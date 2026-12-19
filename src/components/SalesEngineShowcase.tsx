import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, CheckCircle2, Mail, Search, Target, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const stages = [
  { name: "Detect", icon: Search, title: "Company signals", subtitle: "Research companies against your ideal customer profile.", rows: [
    { name: "Northstar Software", detail: "B2B software · target account", status: "Research" },
    { name: "Harbor Logistics", detail: "Logistics · target account", status: "Research" },
    { name: "Summit Services", detail: "Professional services · target account", status: "Research" },
  ], points: ["Save your company profile and targeting criteria", "Discover matching accounts and competitors", "Review public evidence and source dates"] },
  { name: "Find", icon: Users, title: "Decision-maker discovery", subtitle: "Build a contact list for the companies you want to approach.", rows: [
    { name: "Operations Director", detail: "Northstar Software · verify current role", status: "Review" },
    { name: "Head of Procurement", detail: "Harbor Logistics · verify current role", status: "Review" },
    { name: "Managing Director", detail: "Summit Services · verify current role", status: "Review" },
  ], points: ["Search contacts with SignalHire", "Review profiles before revealing contact details", "Add leads manually, import CSVs and organise lists"] },
  { name: "Qualify", icon: Target, title: "Account intelligence", subtitle: "Prioritise opportunities with evidence, not guesswork.", rows: [
    { name: "Fit", detail: "Compare the account with your company profile", status: "Score" },
    { name: "Intent & Signal", detail: "Review supported company research", status: "Evidence" },
    { name: "Buying stage", detail: "Unsupported information stays unknown", status: "Review" },
  ], points: ["Compare Fit, Intent, Signal and Stage", "Read company-specific evidence", "Choose which opportunities deserve outreach"] },
  { name: "Outreach", icon: Mail, title: "Personalised outreach", subtitle: "Bring account context into every conversation.", rows: [
    { name: "Email draft", detail: "Company context and your personal signature", status: "Draft" },
    { name: "Follow-up sequence", detail: "Scheduled steps with sending breaks", status: "Schedule" },
    { name: "Landing page", detail: "A branded page for a lead or campaign", status: "Create" },
  ], points: ["Draft tailored emails and use WhatsApp", "Schedule email follow-ups with pause and resume", "Share personalised or campaign landing pages"] },
  { name: "Track deals", icon: BarChart3, title: "Activity & pipeline", subtitle: "Keep your team close to the next action.", rows: [
    { name: "Lead activity", detail: "Conversations, follow-ups and lead status", status: "Track" },
    { name: "Ghost Analysis", detail: "Review patterns in sent outreach per account", status: "Analyse" },
    { name: "Daily update", detail: "One message captures progress and next steps", status: "Update" },
  ], points: ["Track lead status and account activity", "Review personal activity summaries", "Turn daily work updates into follow-up tasks"] },
];

export function SalesEngineShowcase({ signedIn }: { signedIn: boolean }) {
  const [selected, setSelected] = useState(0);
  const stage = stages[selected] ?? stages[0];

  return (
    <section id="sales-engine" className="scroll-mt-20 border-b border-border bg-card py-20 sm:py-24" aria-labelledby="sales-engine-title">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-10">
        <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="section-kicker">One connected sales workflow</p>
            <h2 id="sales-engine-title" className="section-title mt-4">The EngageIQ.lk sales engine.</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">Find accounts, reach the right people and keep every opportunity moving.</p>
          </div>
          <span className="text-xs text-muted-foreground">Illustrative workflow · not live account data</span>
        </div>

        <div role="tablist" aria-label="Sales workflow" className="mt-12 flex overflow-x-auto border-b border-border">
          {stages.map((item, index) => (
            <button
              key={item.name}
              id={`engine-tab-${index}`}
              role="tab"
              aria-selected={selected === index}
              aria-controls="engine-panel"
              onClick={() => setSelected(index)}
              className={`flex min-w-[140px] flex-1 items-center gap-3 border-b-2 px-3 py-4 text-left transition-colors sm:min-w-0 ${selected === index ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
            >
              <span className="text-[10px] tabular-nums">0{index + 1}</span>
              <span className="text-sm font-semibold">{item.name}</span>
            </button>
          ))}
        </div>

        <div id="engine-panel" role="tabpanel" aria-labelledby={`engine-tab-${selected}`} className="grid border-b border-border lg:grid-cols-2">
          <div className="bg-primary-deep p-7 text-primary-foreground sm:p-10">
            <div className="flex items-start justify-between gap-4">
              <span className="font-display text-6xl font-semibold leading-none text-primary-foreground/20">0{selected + 1}</span>
              <stage.icon className="h-6 w-6 text-primary-foreground/70" strokeWidth={1.5} />
            </div>
            <h3 className="mt-10 font-display text-3xl font-semibold tracking-tight">{stage.title}</h3>
            <p className="mt-3 text-base leading-7 text-primary-foreground/65">{stage.subtitle}</p>
            <ul className="mt-8 border-t border-primary-foreground/15">
              {stage.points.map((point) => (
                <li key={point} className="flex items-start gap-3 border-b border-primary-foreground/15 py-4 text-sm leading-6 text-primary-foreground/85">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary-foreground/60" />{point}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-7 sm:p-10">
            <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Inside your workspace</p>
              <span className="text-[10px] text-muted-foreground">Sample preview</span>
            </div>
            <div>
              {stage.rows.map((row, index) => (
                <div key={row.name} className="grid grid-cols-[28px_1fr_auto] items-center gap-3 border-b border-border py-6">
                  <span className="text-xs tabular-nums text-muted-foreground">0{index + 1}</span>
                  <div className="min-w-0"><p className="text-sm font-semibold text-primary-deep">{row.name}</p><p className="mt-1 text-xs leading-5 text-muted-foreground">{row.detail}</p></div>
                  <span className="text-xs font-semibold text-primary">{row.status}</span>
                </div>
              ))}
            </div>
            <p className="mt-7 text-sm leading-6 text-muted-foreground">Your accounts. Your conversations. One workspace.</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <p className="font-display text-xl font-semibold text-primary-deep">From the first signal to the next step.</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild><Link to={signedIn ? "/app" : "/auth"}>Get started free <ArrowRight /></Link></Button>
            <Button asChild variant="outline"><Link to="/demo">Book a demo</Link></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
