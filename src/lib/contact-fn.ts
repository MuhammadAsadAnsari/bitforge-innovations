import { createServerFn } from "@tanstack/react-start";
import { SITE_EMAIL, SITE_NAME } from "./site";

export type ContactPayload = {
  name: string;
  email: string;
  topic?: string;
  message: string;
};

export type ContactFieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export type ContactResult =
  | {
      ok: true;
      delivery: "resend" | "webhook" | "logged";
      message: string;
    }
  | {
      ok: false;
      formError: string;
      fieldErrors?: ContactFieldErrors;
    };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validatePayload(raw: unknown): {
  data?: ContactPayload;
  errors?: ContactFieldErrors;
} {
  if (raw == null || typeof raw !== "object") {
    return { errors: { message: "Please complete the required fields." } };
  }
  const input = raw as Record<string, unknown>;
  const name = typeof input["name"] === "string" ? input["name"].trim() : "";
  const email = typeof input["email"] === "string" ? input["email"].trim() : "";
  const topic = typeof input["topic"] === "string" ? input["topic"].trim() : "";
  const message = typeof input["message"] === "string" ? input["message"].trim() : "";

  const errors: ContactFieldErrors = {};
  if (name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (name.length > 120) {
    errors.name = "Name must be 120 characters or fewer.";
  }

  if (!EMAIL_RE.test(email)) {
    errors.email = "Please enter a valid email address.";
  } else if (email.length > 180) {
    errors.email = "Email address is too long.";
  }

  if (message.length < 10) {
    errors.message = "Please share a brief description (at least 10 characters).";
  } else if (message.length > 4000) {
    errors.message = "Message must be 4,000 characters or fewer.";
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return {
    data: {
      name,
      email,
      ...(topic ? { topic } : {}),
      message,
    },
  };
}

export const submitContactForm = createServerFn({ method: "POST" })
  .validator((input: ContactPayload) => input)
  .handler(async ({ data }): Promise<ContactResult> => {
    const validated = validatePayload(data);
    if (validated.errors || !validated.data) {
      return {
        ok: false,
        formError: "Please check the highlighted fields and try again.",
        ...(validated.errors ? { fieldErrors: validated.errors } : {}),
      };
    }

    const { name, email, topic, message } = validated.data;
    const resendKey = process.env["RESEND_API_KEY"];
    const webhookUrl = process.env["CONTACT_WEBHOOK_URL"];
    const fromEmail = process.env["CONTACT_FROM_EMAIL"] ?? `Website <onboarding@resend.dev>`;

    if (resendKey) {
      try {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [SITE_EMAIL],
            reply_to: email,
            subject: `[${SITE_NAME}] Enquiry from ${name}${topic ? ` — ${topic}` : ""}`,
            text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic ?? "General"}\n\n${message}`,
          }),
        });

        if (!res.ok) {
          const detail = await res.text();
          console.error(`Resend API error (${res.status}): ${detail}`);
          return {
            ok: false,
            formError: `We couldn't deliver your message right now. Please email us directly at ${SITE_EMAIL}.`,
          };
        }

        return {
          ok: true,
          delivery: "resend",
          message: "Thanks, your message is with us. We reply within one working day.",
        };
      } catch (error) {
        console.error("Failed to send contact email via Resend:", error);
        return {
          ok: false,
          formError: `We couldn't reach our mail service. Please email ${SITE_EMAIL} directly.`,
        };
      }
    }

    if (webhookUrl) {
      try {
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source: "bitforge-website",
            receivedAt: new Date().toISOString(),
            name,
            email,
            topic: topic ?? "General",
            message,
          }),
        });

        if (!res.ok) {
          console.error(`Contact webhook error (${res.status})`);
          return {
            ok: false,
            formError: `We couldn't deliver your message right now. Please email us directly at ${SITE_EMAIL}.`,
          };
        }

        return {
          ok: true,
          delivery: "webhook",
          message: "Thanks, your message is with us. We reply within one working day.",
        };
      } catch (error) {
        console.error("Failed to post contact inquiry to webhook:", error);
        return {
          ok: false,
          formError: `We couldn't deliver your message right now. Please email ${SITE_EMAIL} directly.`,
        };
      }
    }

    console.info(
      "[contact-enquiry]",
      JSON.stringify({
        receivedAt: new Date().toISOString(),
        name,
        email,
        topic: topic ?? "General",
        messageLength: message.length,
      }),
    );

    return {
      ok: true,
      delivery: "logged",
      message: "Thanks, your message has been recorded. We reply within one working day.",
    };
  });
