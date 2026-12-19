import { ArrowUpRight, Building2, CheckCircle2, Clock3, Mail, Search } from "lucide-react";

const accounts = [
  { company: "Northstar Software", industry: "B2B software", fit: "High", signal: "Hiring", stage: "Research" },
  { company: "Harbor Logistics", industry: "Logistics", fit: "High", signal: "Expansion", stage: "Review" },
  { company: "Summit Services", industry: "Professional services", fit: "Medium", signal: "New lead", stage: "Saved" },
];

/** Static, clearly labelled product illustration. It never implies live customer activity. */
export function LiveDashboardPreview() {
  return (
    <div className="overflow-hidden rounded-lg border border-primary-deep/15 bg-card shadow-elevated" aria-label="Illustrative EngageIQ.lk account intelligence workspace">
      <div className="flex items-center justify-between border-b border-border bg-primary-deep px-4 py-3 text-primary-foreground sm:px-5">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 bg-primary-glow" aria-hidden />
          <span className="text-[10px] font-bold uppercase tracking-[0.16em]">EngageIQ.lk / Account intelligence</span>
        </div>
        <span className="text-[9px] uppercase tracking-wider text-primary-foreground/60">Sample workspace</span>
      </div>

      <div className="grid grid-cols-[44px_1fr] sm:grid-cols-[52px_1fr]">
        <div className="flex flex-col items-center gap-5 border-r border-border bg-secondary/45 py-5 text-primary" aria-hidden>
          <Search className="h-4 w-4" />
          <Building2 className="h-4 w-4" />
          <Mail className="h-4 w-4" />
        </div>

        <div className="min-w-0 p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">Today’s focus</p>
              <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-primary-deep">Accounts worth a closer look</h3>
            </div>
            <span className="hidden border border-border px-2 py-1 text-[9px] font-medium text-muted-foreground sm:block">This week</span>
          </div>

          <div className="grid grid-cols-3 border-b border-border py-4">
            {[
              ["24", "Accounts reviewed"],
              ["06", "High-fit matches"],
              ["03", "Next actions"],
            ].map(([value, label], index) => (
              <div key={label} className={index > 0 ? "border-l border-border pl-3 sm:pl-5" : ""}>
                <p className="font-display text-2xl font-semibold tabular-nums text-primary-deep sm:text-3xl">{value}</p>
                <p className="mt-1 text-[9px] leading-4 text-muted-foreground sm:text-[10px]">{label}</p>
              </div>
            ))}
          </div>

          <div className="pt-3">
            <div className="hidden grid-cols-[1fr_52px_66px] gap-2 px-2 pb-2 text-[8px] font-bold uppercase tracking-wider text-muted-foreground sm:grid">
              <span>Account</span><span>Fit</span><span>Signal</span>
            </div>
            {accounts.map((account) => (
              <div key={account.company} className="grid grid-cols-[1fr_auto] items-center gap-3 border-t border-border px-1 py-3 sm:grid-cols-[1fr_52px_66px] sm:px-2">
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold text-primary-deep sm:text-xs">{account.company}</p>
                  <p className="mt-0.5 truncate text-[9px] text-muted-foreground">{account.industry} · {account.stage}</p>
                </div>
                <span className="text-[9px] font-semibold text-primary sm:text-[10px]">{account.fit}</span>
                <span className="hidden text-[9px] text-muted-foreground sm:block">{account.signal}</span>
              </div>
            ))}
          </div>

          <div className="mt-3 border-l-2 border-primary bg-secondary/55 p-3 sm:p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-primary">Company signal</p>
              <ArrowUpRight className="h-3.5 w-3.5 text-primary" />
            </div>
            <p className="mt-2 text-xs font-semibold text-primary-deep">Northstar is expanding its revenue operations team.</p>
            <p className="mt-1 text-[10px] leading-5 text-muted-foreground">Review the source, compare it with your ICP, then decide whether outreach is worthwhile.</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[9px] text-muted-foreground">
              <span className="flex items-center gap-1"><CheckCircle2 className="h-3 w-3 text-success" /> Evidence attached</span>
              <span className="flex items-center gap-1"><Clock3 className="h-3 w-3" /> Source date shown</span>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-border px-4 py-2 text-[9px] text-muted-foreground">Illustrative preview · not live account data</div>
    </div>
  );
}
