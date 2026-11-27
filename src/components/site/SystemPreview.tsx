import { CheckCircle2, Clock, Package, Receipt, Users } from "lucide-react";

type SystemId = "crm" | "orders" | "pos" | "apartments";

export function SystemPreview({ id }: { id: SystemId }) {
  if (id === "crm") {
    return (
      <div
        aria-hidden="true"
        className="rounded-lg border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-card"
      >
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" />
            <span className="font-display text-sm font-semibold">Sales Pipeline</span>
          </div>
          <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent-foreground">
            18 active deals
          </span>
        </div>
        <div className="mt-4 space-y-2.5">
          {[
            {
              client: "Al-Noor Distributors",
              stage: "Proposal sent",
              value: "PKR 640k",
              due: "Today",
            },
            { client: "Crescent Foods", stage: "Demo booked", value: "PKR 420k", due: "Thu" },
            { client: "Harbour Property Group", stage: "Qualified", value: "PKR 950k", due: "Mon" },
          ].map((row) => (
            <div
              key={row.client}
              className="flex items-center justify-between rounded-md border border-border/80 bg-surface/70 px-3 py-2 text-xs"
            >
              <div>
                <p className="font-medium text-foreground">{row.client}</p>
                <p className="text-muted-foreground">{row.stage}</p>
              </div>
              <div className="text-right font-mono">
                <p className="font-medium text-foreground">{row.value}</p>
                <p className="text-[11px] text-primary">Follow-up: {row.due}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "orders") {
    return (
      <div
        aria-hidden="true"
        className="rounded-lg border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-card"
      >
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4 text-primary" />
            <span className="font-display text-sm font-semibold">Order &amp; Stock Sync</span>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">3 channels live</span>
        </div>
        <div className="mt-4 space-y-2.5">
          {[
            {
              id: "#ORD-4821",
              channel: "Web Store",
              status: "Dispatched",
              badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
            },
            {
              id: "#ORD-4822",
              channel: "WhatsApp Desk",
              status: "Stock reserved",
              badge: "bg-accent text-accent-foreground border-primary/20",
            },
            {
              id: "#ORD-4823",
              channel: "Shop Counter",
              status: "Packed",
              badge: "bg-secondary text-secondary-foreground border-border",
            },
          ].map((o) => (
            <div
              key={o.id}
              className="flex items-center justify-between rounded-md border border-border/80 bg-surface/70 px-3 py-2 text-xs"
            >
              <div>
                <p className="font-mono font-medium text-foreground">{o.id}</p>
                <p className="text-muted-foreground">{o.channel}</p>
              </div>
              <span className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${o.badge}`}>
                {o.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "pos") {
    return (
      <div
        aria-hidden="true"
        className="rounded-lg border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-card"
      >
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <Receipt className="h-4 w-4 text-primary" />
            <span className="font-display text-sm font-semibold">Counter POS · Shift #14</span>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            Offline-ready
          </span>
        </div>
        <div className="mt-4 space-y-2 text-xs">
          <div className="flex justify-between text-muted-foreground">
            <span>2 × Cold Brew Bottle</span>
            <span className="font-mono text-foreground">1,100</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>1 × Almond Croissant</span>
            <span className="font-mono text-foreground">480</span>
          </div>
          <div className="flex justify-between border-t border-border pt-2 font-semibold text-foreground">
            <span>Total (Card + Cash split)</span>
            <span className="font-mono text-primary">PKR 1,580</span>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between rounded-md bg-surface px-3 py-2 text-[11px] text-muted-foreground">
          <span>Branch 02 cash variance</span>
          <span className="font-mono font-semibold text-foreground">PKR 0</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="rounded-lg border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-card"
    >
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary" />
          <span className="font-display text-sm font-semibold">Building Dues &amp; Tickets</span>
        </div>
        <span className="font-mono text-[11px] text-muted-foreground">120 units</span>
      </div>
      <div className="mt-4 space-y-2.5">
        {[
          { unit: "Flat 4-B · T. Mahmood", detail: "Nov Maintenance · Paid", ok: true },
          { unit: "Flat 7-A · S. Siddiqui", detail: "Arrears: PKR 12,000", ok: false },
          { unit: "Ticket #309 · Lift B Sensor", detail: "Assigned to technician", ok: true },
        ].map((item) => (
          <div
            key={item.unit}
            className="flex items-center justify-between rounded-md border border-border/80 bg-surface/70 px-3 py-2 text-xs"
          >
            <div>
              <p className="font-medium text-foreground">{item.unit}</p>
              <p className="text-muted-foreground">{item.detail}</p>
            </div>
            <CheckCircle2
              className={`h-4 w-4 shrink-0 ${item.ok ? "text-emerald-600" : "text-primary"}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
