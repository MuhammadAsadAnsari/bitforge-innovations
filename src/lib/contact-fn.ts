import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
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
const GAS_URL_RE = /^https:\/\/script\.google(?:usercontent)?\.com\/macros\//i;
const DEFAULT_CONTACT_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbwWy5XYPrTTY1M_ceK7qR2dHarrbkitBrafZM0mEucDKZWkU4Ca2rmkg2NCr9K2nII4/exec";

function readEnvValue(source: unknown, key: string): string | undefined {
  if (!source || typeof source !== "object") return undefined;
  const value = (source as Record<string, unknown>)[key];
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function getServerEnv(key: string): string | undefined {
  try {
    const req = getRequest() as Request & {
      runtime?: { cloudflare?: { env?: Record<string, unknown> } };
    };
    const cfReqEnv = readEnvValue(req?.runtime?.cloudflare?.env, key);
    if (cfReqEnv) return cfReqEnv;
  } catch {
    // getRequest() is unavailable outside an active request context.
  }

  const nitroGlobalEnv = readEnvValue(
    (globalThis as { __env__?: Record<string, unknown> }).__env__,
    key,
  );
  if (nitroGlobalEnv) return nitroGlobalEnv;

  if (typeof process !== "undefined") {
    const nodeEnv = readEnvValue(process.env, key);
    if (nodeEnv) return nodeEnv;
  }

  return undefined;
}

function isErrorJsonPayload(body: string): string | undefined {
  const trimmed = body.trim();
  if (!trimmed.startsWith("{")) return undefined;
  try {
    const parsed = JSON.parse(trimmed) as {
      ok?: unknown;
      success?: unknown;
      status?: unknown;
      error?: unknown;
      message?: unknown;
    };
    const failed = parsed.ok === false || parsed.success === false || parsed.status === "error";
    if (!failed) return undefined;
    if (typeof parsed.error === "string" && parsed.error.trim()) return parsed.error.trim();
    if (typeof parsed.message === "string" && parsed.message.trim()) return parsed.message.trim();
    return "Webhook reported an application error.";
  } catch {
    return undefined;
  }
}

async function postToWebhook(
  webhookUrl: string,
  payload: Record<string, unknown>,
): Promise<{ ok: true } | { ok: false; reason: string }> {
  const isAppsScript = GAS_URL_RE.test(webhookUrl);
  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/plain, */*",
    },
    body: JSON.stringify(payload),
    redirect: isAppsScript ? "manual" : "follow",
  });

  if (isAppsScript) {
    // Google Apps Script executes doPost(e) and responds with a 302 redirect to
    // script.googleusercontent.com/macros/echo (or accounts.google.com if not public).
    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("location") ?? "";
      if (location.includes("accounts.google.com")) {
        return {
          ok: false,
          reason:
            "Apps Script redirected to Google Sign-In; deploy the Web App with access set to Anyone.",
        };
      }

      if (location) {
        try {
          const echoRes = await fetch(location, { method: "GET" });
          if (echoRes.url.includes("accounts.google.com")) {
            return {
              ok: false,
              reason:
                "Apps Script echo redirected to Google Sign-In; check Web App deployment permissions.",
            };
          }
          if (echoRes.ok) {
            const echoBody = await echoRes.text();
            const jsonErr = isErrorJsonPayload(echoBody);
            if (jsonErr) {
              return { ok: false, reason: jsonErr };
            }
          }
        } catch (err) {
          // doPost already ran before GAS issued the echo redirect.
          console.warn("Apps Script echo follow failed after 302 redirect:", err);
        }
      }

      return { ok: true };
    }

    if (res.type === "opaqueredirect") {
      return { ok: true };
    }
  }

  if (res.url && res.url.includes("accounts.google.com")) {
    return {
      ok: false,
      reason: "Webhook redirected to Google Sign-In; verify Web App access is set to Anyone.",
    };
  }

  if (!res.ok) {
    return { ok: false, reason: `HTTP ${res.status}` };
  }

  const body = await res.text();
  const jsonErr = isErrorJsonPayload(body);
  if (jsonErr) {
    return { ok: false, reason: jsonErr };
  }

  return { ok: true };
}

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
    const resendKey = getServerEnv("RESEND_API_KEY");
    const webhookUrl = getServerEnv("CONTACT_WEBHOOK_URL") ?? DEFAULT_CONTACT_WEBHOOK_URL;
    const fromEmail = getServerEnv("CONTACT_FROM_EMAIL") ?? `Website <onboarding@resend.dev>`;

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
        const outcome = await postToWebhook(webhookUrl, {
          source: "bitforge-website",
          receivedAt: new Date().toISOString(),
          name,
          email,
          topic: topic ?? "General",
          message,
        });

        if (!outcome.ok) {
          console.error(`Contact webhook error: ${outcome.reason}`);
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
