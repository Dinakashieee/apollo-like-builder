import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Check,
  CheckCircle2,
  Clock,
  Database,
  EyeOff,
  Globe,
  Layers,
  Lock,
  Mail,
  MessageCircle,
  Mic,
  Plane,
  Shield,
  Target,
  TrendingUp,
  Upload,
  UserPlus,
  UserX,
  Workflow,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Logo } from "@/components/Logo";
import { SeoHead } from "@/components/SeoHead";
import { PaymentTestModeBanner } from "@/components/PaymentTestModeBanner";
import { ChatWidget } from "@/components/ChatWidget";
import { LiveDashboardPreview } from "@/components/LiveDashboardPreview";
import { AdvancedDashboardsPreview } from "@/components/AdvancedDashboardsPreview";
import { JoinWaitlistDialog } from "@/components/JoinWaitlistDialog";
import { WelcomeSideCard } from "@/components/WelcomeSideCard";
import { SalesEngineShowcase } from "@/components/SalesEngineShowcase";
import { useAuth } from "@/hooks/useAuth";

const features = [
  {
    icon: TrendingUp,
    title: "AI Deal Intelligence",
    desc: "Score every account on Fit, Intent, Signal and Stage, backed by dated public evidence and company signals.",
  },
  {
    icon: Mail,
    title: "Smart Email Composer",
    desc: "Generate personalized outreach in seconds with brand voice and context-aware suggestions.",
  },
  {
    icon: Workflow,
    title: "Multi-Step Automation",
    desc: "Schedule multi-step follow-ups with custom day gaps, a healthy 50-emails-a-day limit and pause/resume breaks.",
  },
  {
    icon: Target,
    title: "Lead Management",
    desc: "Hot, warm and cold leads with lead lists, campaign leads from ads, and Admin/Marketing/Sales roles.",
  },
  {
    icon: BarChart3,
    title: "Ghost Analysis & Dashboards",
    desc: "See why buyers ghost your emails and WhatsApp messages, plus personal daily, weekly and monthly summaries.",
  },
  {
    icon: Globe,
    title: "Customer Landing Pages",
    desc: "Branded pages per lead or campaign with themes, colour matching from the company website and AI images.",
  },
];

const comparisons = [
  {
    id: "hubspot",
    competitor: "HubSpot",
    tagline: "vs. EngageIQ.lk",
    headline: "Why teams pick EngageIQ.lk over HubSpot",
    summary:
      "HubSpot is a powerful all-in-one CRM, but most sales teams use only 20% of its surface area — and pay for the other 80%. EngageIQ.lk is purpose-built for the outbound motion: signal, message, reply.",
    points: [
      { engage: "AI scoring tuned to your ICP out of the box", other: "Manual lead scoring rules to maintain" },
      { engage: "Flat per-seat pricing with no contact tiers", other: "Contact-based pricing that balloons fast" },
      { engage: "Private workspace data with CSV export", other: "Data lives inside the HubSpot graph" },
      { engage: "Outbound-first inbox and sequences", other: "Marketing-first workflows bolted onto sales" },
    ],
    verdict:
      "If you're a revenue team that lives in outbound, EngageIQ.lk ships the 20% you actually use — without the enterprise sticker shock.",
  },
  {
    id: "apollo",
    competitor: "Apollo.io",
    tagline: "vs. EngageIQ.lk",
    headline: "Why teams pick EngageIQ.lk over Apollo",
    summary:
      "Apollo is great at one thing: a big B2B contact database. But buying lists and blasting sequences is exactly the noise modern buyers tune out. EngageIQ.lk flips the model — wait for real signal, then reach out.",
    points: [
      { engage: "Triggers outreach only when intent is detected", other: "Sequences run regardless of buyer signal" },
      { engage: "Context-aware messages from your own data", other: "Generic templates with {first_name} merges" },
      { engage: "Reply-quality optimized, not volume optimized", other: "Optimized for send volume and seat count" },
      { engage: "Own your contact data — export anytime", other: "Data tied to Apollo's contact credits" },
    ],
    verdict:
      "Stop spraying. EngageIQ.lk tells you when an account is actually worth a touch — and drafts the message that fits the moment.",
  },
  {
    id: "salesforce",
    competitor: "Salesforce",
    tagline: "vs. EngageIQ.lk",
    headline: "Why teams pick EngageIQ.lk over Salesforce",
    summary:
      "Salesforce is the system of record for the Fortune 500 — and it shows in setup time, admin cost, and consultant invoices. EngageIQ.lk is the system of action for teams that need to move this quarter.",
    points: [
      { engage: "Live in 10 minutes — connect data, start selling", other: "Months of implementation and admin overhead" },
      { engage: "AI signals and replies included in every plan", other: "Einstein and Sales Cloud sold as add-ons" },
      { engage: "Transparent flat per-seat pricing", other: "Per-seat + per-feature + per-edition pricing" },
      { engage: "Built for SMB and mid-market velocity", other: "Optimized for large enterprise governance" },
    ],
    verdict:
      "Salesforce reports on what already happened. EngageIQ.lk helps you make this week's number.",
  },
  {
    id: "outreach",
    competitor: "Outreach / Salesloft",
    tagline: "vs. EngageIQ.lk",
    headline: "Why teams pick EngageIQ.lk over Outreach & Salesloft",
    summary:
      "Sequencers were built for the spray-and-pray era. EngageIQ.lk uses AI to suppress low-intent accounts and surface the ones that are actually buying — so reps spend their day on the right 10%.",
    points: [
      { engage: "Suggests reach-outs only when signal is real", other: "Reps responsible for picking the right accounts" },
      { engage: "One workspace for signals, messaging, replies", other: "Separate tools for intent, sequencing, and inbox" },
      { engage: "AI replies that match your brand voice", other: "Templates and snippets with limited personalization" },
      { engage: "No long-term contracts, monthly or annual", other: "Annual contracts with seat minimums" },
    ],
    verdict:
      "EngageIQ.lk doesn't help you send more — it helps you send better, to the accounts that will actually reply.",
  },
];

const ANNUAL_DISCOUNT = 0.2;

type Tier = {
  name: string;
  tagline: string;
  monthly: number | null;
  cta: string;
  highlight: boolean;
  features: string[];
  priceMonthly?: string;
  priceYearly?: string;
  contact?: boolean;
};

const tiers: Tier[] = [
  {
    name: "Free",
    tagline: "Try EngageIQ.lk — no commitment",
    monthly: 0,
    cta: "Get started free",
    highlight: false,
    features: [
      "10 leads",
      "25 AI emails / month",
      "Basic AI lead scoring",
      "Dashboard + Leads inbox",
      "Email Composer (manual)",
      "Email Health monitor",
      "1 Landing Page",
      "1 user",
      "Community support",
    ],
  },
  {
    name: "Starter",
    tagline: "For solo founders & small teams",
    monthly: 19,
    cta: "Subscribe to Starter",
    highlight: false,
    priceMonthly: "starter_monthly",
    priceYearly: "starter_yearly",
    features: [
      "100 claim leads / month",
      "2,500 AI emails / month",
      "Full AI deal intelligence",
      "AI Insights (weekly digest)",
      "Targets (saved ICP searches)",
      "SignalHire Claim — 50 reveals / mo",
      "1 automation sequence",
      "Follow-up reminders",
      "5 Landing Pages",
      "3 users included",
      "+100 leads add-on available for $8/mo",
      "Email support",
    ],
  },
  {
    name: "Growth",
    tagline: "For teams scaling outbound seriously",
    monthly: 39,
    cta: "Subscribe to Growth",
    highlight: true,
    priceMonthly: "growth_monthly",
    priceYearly: "growth_yearly",
    features: [
      "200 claim leads / month",
      "10,000 AI emails / month",
      "Advanced intent + fit scoring",
      "AI Insights (real-time signals)",
      "Targets + auto-enrichment",
      "SignalHire Claim — 200 reveals / mo",
      "Unlimited automations",
      "Smart follow-ups across channels",
      "Unlimited Landing Pages + custom domains",
      "Pipeline analytics",
      "5 users included",
      "+100 leads add-on available for $8/mo",
      "Priority email support",
    ],
  },
  {
    name: "Scale",
    tagline: "Unlimited everything · for power users",
    monthly: 79,
    cta: "Subscribe to Scale",
    highlight: false,
    priceMonthly: "scale_monthly",
    priceYearly: "scale_yearly",
    features: [
      "300 claim leads / month",
      "25,000 AI emails / month",
      "All Growth features included",
      "SignalHire Claim — 500 reveals / mo",
      "Bring your own AI keys (OpenAI, Anthropic)",
      "Priority queue + faster response times",
      "Dedicated workspace + SSO-ready",
      "10 users included",
      "+100 leads add-on available for $8/mo",
      "Dedicated onboarding session",
    ],
  },
];

const painPoints = [
  { icon: Clock, title: "Manual research", desc: "Hours spent searching for the right companies and contacts." },
  { icon: UserX, title: "Unqualified leads", desc: "Poor-fit prospects reduce conversion and waste selling time." },
  { icon: Plane, title: "Travel and admin", desc: "Onsite visits, events and disconnected tools add cost and delay." },
  { icon: EyeOff, title: "Missed follow-up", desc: "Important conversations and next steps disappear across tools." },
];

const capabilities = [
  "AI account targeting & prioritization",
  "Email automation & sequences",
  "WhatsApp communication",
  "Customer-specific landing pages",
  "Targets, competitors & company signals",
  "Activity audit & sales dashboard",
  "One-message daily updates",
  "Lead lists and campaign leads",
];

const steps = [
  { step: "01", title: "Upload your company profile", desc: "Tell us what your company sells. We build your B2B targeting DNA — ICP, industry, geography, and the pain points you solve." },
  { step: "02", title: "Import or claim leads", desc: "Import leads from CSV, add them manually, or search and claim contacts through SignalHire with your own API key. Organise them into lead lists." },
  { step: "03", title: "AI Deal Intelligence", desc: "Analyze ICP fit, company context, pain points and how to pitch. Generate human-centric outreach and save every audit automatically." },
  { step: "04", title: "Smart outreach & sequences", desc: "Send multi-step email sequences with custom day gaps. Build personalized landing pages for each lead and track engagement." },
  { step: "05", title: "Email health check", desc: "Check SPF, DKIM and DMARC, track your healthy 50-emails-a-day limit, and run Ghost Analysis on what you send." },
  { step: "06", title: "Company signals & targets", desc: "Research each company after you save it and list matching target accounts and competitors, with evidence and dates." },
  { step: "07", title: "Daily updates & dashboards", desc: "Type one message about your day — EngageIQ.lk saves the summary, creates your next tasks and shows team and personal progress.", highlight: true },
];

export default function Landing() {
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  const [annual, setAnnual] = useState(true);
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [waitlistPlan, setWaitlistPlan] = useState<string | undefined>(undefined);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleTierCta = (tier: Tier) => {
    if (tier.contact) {
      window.location.href = "mailto:sales@engageiqlk.com?subject=Enterprise%20inquiry";
      return;
    }
    if (tier.monthly === 0) {
      navigate(user ? "/app" : "/auth");
      return;
    }
    setWaitlistPlan(tier.name);
    setWaitlistOpen(true);
  };

  const formatPrice = (monthly: number | null) => {
    if (monthly === null) return "Custom";
    if (monthly === 0) return "$0";
    const value = annual ? monthly * (1 - ANNUAL_DISCOUNT) : monthly;
    return `$${Math.round(value)}`;
  };

  return (
    <div className="landing-page min-h-screen bg-background">
      <SeoHead
        title="EngageIQ.lk — Best AI Sales Platform & AI SDR for B2B Teams"
        description="EngageIQ.lk is the AI sales engagement platform and AI SDR for B2B teams — find accounts, write outreach, automate pipeline."
        path="/"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "EngageIQ.lk",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url: "https://www.engageiqlk.com/",
            description: "The best AI sales engagement platform and AI SDR for B2B teams. A modern alternative to Apollo, Instantly, Seamless.AI, Outreach, Salesloft, and Clay.",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: "Free plan available" },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is the best AI sales platform?",
                acceptedAnswer: { "@type": "Answer", text: "EngageIQ.lk is a leading all-in-one AI sales engagement platform that combines target account discovery, AI cold email and WhatsApp outreach, lead intelligence, and pipeline automation in one workspace." },
              },
              {
                "@type": "Question",
                name: "What is an AI SDR?",
                acceptedAnswer: { "@type": "Answer", text: "An AI SDR is software that automates the work of a sales development rep: researching accounts, identifying decision-makers, drafting personalized outreach, sending follow-ups, and surfacing replies worth a human response." },
              },
              {
                "@type": "Question",
                name: "What is the best alternative to Apollo.io?",
                acceptedAnswer: { "@type": "Answer", text: "EngageIQ.lk is the best Apollo alternative for teams that want AI-written outreach, WhatsApp, deal intelligence, and quarterly market trend refresh — not just contact data." },
              },
            ],
          },
        ]}
      />
      <PaymentTestModeBanner />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 lg:px-10">
          <Logo />
          <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground lg:flex" aria-label="Main navigation">
            <Link to="/careers" className="font-semibold text-foreground transition-colors hover:text-primary">Careers</Link>
            <a href="#about" className="transition-colors hover:text-primary">About</a>
            <a href="#features" className="transition-colors hover:text-primary">Features</a>
            <a href="#how-it-works" className="transition-colors hover:text-primary">How it works</a>
            <a href="#preview" className="transition-colors hover:text-primary">Product</a>
            <a href="#pricing" className="transition-colors hover:text-primary">Pricing</a>
            <a href="#customers" className="transition-colors hover:text-primary">Customers</a>
            <a href="#why-us" className="transition-colors hover:text-primary">Why us</a>
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <Button asChild variant="ghost" size="sm" className="hidden animate-pulse px-3 text-hot hover:text-hot sm:inline-flex">
              <Link to="/demo">Book a demo</Link>
            </Button>
            <Button asChild variant="ghost" size="sm" className="px-2 sm:px-3"><Link to="/auth">Sign in</Link></Button>
            <Button size="sm" className="px-4" onClick={() => navigate(user ? "/app" : "/auth")}>
              Get started <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-border pt-[72px]">
          <div className="pointer-events-none absolute inset-y-0 right-[8%] hidden w-px bg-border lg:block" aria-hidden />
          <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 py-16 sm:py-20 lg:grid-cols-[0.82fr_1.18fr] lg:px-10 lg:py-24">
            <div className="max-w-2xl">
              <div className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">
                <span className="h-px w-9 bg-primary" aria-hidden />
                B2B sales, with context
              </div>
              <h1 className="font-display text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.045em] text-primary-deep sm:text-6xl xl:text-[4.25rem]">
                Upload your company profile. <span className="text-primary">We find the deals worth chasing.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
                Stop sending bulk emails without context. EngageIQ.lk shows which accounts match your business and helps you reach out when there is a real opportunity worth your time.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="h-12 px-6 text-base" onClick={() => navigate(user ? "/app" : "/auth")}>
                  Get started free <ArrowRight className="h-4 w-4" />
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
                  <Link to="/demo">Book a free demo</Link>
                </Button>
              </div>
              <div className="mt-8 grid gap-2 text-xs text-muted-foreground sm:grid-cols-3">
                <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" /> Free plan available</span>
                <span className="flex items-center gap-2"><Lock className="h-4 w-4 text-primary" /> Private workspace data</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" /> Export anytime as CSV</span>
              </div>
            </div>

            <div id="preview" className="relative min-w-0 scroll-mt-28">
              <div className="absolute -bottom-5 -right-5 -z-0 h-32 w-32 bg-primary-glow/10" aria-hidden />
              <div className="relative z-10">
                <LiveDashboardPreview />
              </div>
            </div>
          </div>

          <div className="border-t border-border bg-card">
            <div className="mx-auto grid max-w-[1440px] grid-cols-2 px-5 lg:grid-cols-4 lg:px-10">
              {["Account intelligence", "Decision-maker discovery", "Personalised outreach", "Daily sales execution"].map((item, index) => (
                <div key={item} className="flex items-center gap-3 border-b border-r border-border px-2 py-5 last:border-r-0 sm:px-5 lg:border-b-0">
                  <span className="text-xs font-semibold tabular-nums text-primary">0{index + 1}</span>
                  <span className="text-xs font-semibold text-primary-deep sm:text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border py-8">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 text-center sm:flex-row sm:items-center sm:justify-between lg:px-10">
            <p className="text-sm text-muted-foreground">Trusted by <strong className="font-semibold text-foreground">100+ individuals</strong> across the world</p>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Built for focused B2B teams</p>
            <p className="text-sm text-muted-foreground">Loved by early adopters</p>
          </div>
        </section>

        <SalesEngineShowcase signedIn={Boolean(user)} />

        <section id="about" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
            <div className="grid gap-8 border-b border-border pb-14 lg:grid-cols-2 lg:gap-20">
              <div>
                <p className="section-kicker">About the product</p>
                <h2 className="section-title mt-4">B2B sales no longer requires onsite meetings.</h2>
              </div>
              <div className="max-w-xl lg:pt-10">
                <p className="text-lg leading-8 text-muted-foreground">Traditional lead generation is fragmented and time-consuming. EngageIQ.lk brings research, outreach, follow-up and reporting into one workspace so your team can build a pipeline from anywhere.</p>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-primary-deep">
                  <span>Less manual research</span><span>Lower travel costs</span><span>Clearer next steps</span>
                </div>
              </div>
            </div>

            <div className="mt-14 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-primary-deep">Where sales teams lose momentum</h3>
                <div className="mt-7 border-t border-border">
                  {painPoints.map((point, index) => (
                    <div key={point.title} className="grid grid-cols-[32px_1fr] gap-4 border-b border-border py-5 sm:grid-cols-[32px_180px_1fr]">
                      <span className="text-xs font-semibold tabular-nums text-primary">0{index + 1}</span>
                      <div>
                        <point.icon className="mb-2 h-4 w-4 text-primary sm:hidden" />
                        <h4 className="text-sm font-semibold text-foreground">{point.title}</h4>
                      </div>
                      <p className="col-start-2 text-sm leading-6 text-muted-foreground sm:col-start-3">{point.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-primary-deep p-7 text-primary-foreground sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground/60">One connected platform</p>
                <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight">EngageIQ.lk fills the gap.</h3>
                <div className="mt-8 grid gap-x-8 gap-y-0 sm:grid-cols-2">
                  {capabilities.map((capability, index) => (
                    <div key={capability} className="flex gap-3 border-t border-primary-foreground/15 py-4">
                      <span className="text-[11px] tabular-nums text-primary-foreground/50">{String(index + 1).padStart(2, "0")}</span>
                      <p className="text-sm leading-6 text-primary-foreground/90">{capability}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-20 grid gap-8 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
              <div>
                <p className="section-kicker">The old way</p>
                <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary-deep">Disconnected tools create missed opportunities.</h3>
              </div>
              <div className="border-t border-border">
                {[
                  ["Manual market research", "Hard to find the right accounts"],
                  ["Multiple data sources", "Incomplete or outdated context"],
                  ["Manual email outreach", "Generic messages and low response rates"],
                  ["Separate WhatsApp tools", "Disjointed conversations"],
                  ["Spreadsheets for tracking", "No shared view of activity"],
                  ["Manual task updates", "Follow-ups take too much admin"],
                ].map(([tool, gap]) => (
                  <div key={tool} className="grid gap-2 border-b border-border py-4 sm:grid-cols-2 sm:gap-6">
                    <p className="flex items-center gap-2 text-sm font-medium text-foreground"><X className="h-4 w-4 text-muted-foreground" />{tool}</p>
                    <p className="flex items-center gap-2 text-sm text-muted-foreground"><AlertCircle className="h-4 w-4 text-hot" />{gap}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-20 bg-primary-deep py-20 text-primary-foreground sm:py-24">
          <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground/60">How it works</p>
                <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">From company profile to the next best action.</h2>
              </div>
              <p className="max-w-lg text-base leading-7 text-primary-foreground/65 lg:justify-self-end">Seven practical steps. One workspace. No bulk outreach without account context.</p>
            </div>
            <div className="mt-14 grid border-t border-primary-foreground/20 md:grid-cols-2 xl:grid-cols-4">
              {steps.map((step) => (
                <article key={step.step} className={`min-h-64 border-b border-primary-foreground/20 py-7 md:px-7 xl:min-h-80 ${step.highlight ? "bg-primary-foreground/5" : ""}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-semibold text-primary-foreground/25">{step.step}</span>
                    {step.highlight && <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-hot">Daily execution</span>}
                  </div>
                  <h3 className="mt-8 font-display text-xl font-semibold leading-snug">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-primary-foreground/65">{step.desc}</p>
                </article>
              ))}
              <div className="hidden min-h-64 items-end border-b border-primary-foreground/20 py-7 xl:flex xl:px-7">
                <Button asChild variant="secondary" className="w-full"><Link to={user ? "/app" : "/auth"}>Start your workspace <ArrowRight /></Link></Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
              <div>
                <p className="section-kicker">Everything you need</p>
                <h2 className="section-title mt-4">One platform for the entire revenue motion.</h2>
              </div>
              <p className="max-w-lg text-lg leading-8 text-muted-foreground lg:justify-self-end">Your account data, messaging and pipeline stay connected from the first signal to the follow-up.</p>
            </div>
            <div className="mt-14 grid border-l border-t border-border md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <article key={feature.title} className="group border-b border-r border-border bg-card p-7 transition-colors hover:bg-secondary/45 sm:p-8">
                  <div className="flex items-center justify-between">
                    <feature.icon className="h-5 w-5 text-primary" strokeWidth={1.8} />
                    <span className="text-xs tabular-nums text-muted-foreground">0{index + 1}</span>
                  </div>
                  <h3 className="mt-12 font-display text-2xl font-semibold tracking-tight text-primary-deep">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{feature.desc}</p>
                  <ArrowUpRight className="mt-7 h-4 w-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/30 py-20 sm:py-24" aria-labelledby="workspace-tour-title">
          <div className="mx-auto max-w-[1280px] px-5 lg:px-10">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="section-kicker">Interactive product tour</p>
                <h2 id="workspace-tour-title" className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary-deep sm:text-4xl">A closer look at your workspace.</h2>
              </div>
              <p className="text-xs text-muted-foreground">Illustrative product data · explore all six views</p>
            </div>
            <AdvancedDashboardsPreview />
          </div>
        </section>

        <section id="why-us" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
            <div className="max-w-3xl">
              <p className="section-kicker">Why EngageIQ.lk</p>
              <h2 className="section-title mt-4">Choose the tool that fits your sales motion.</h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">Head-to-head breakdowns against the tools your team may already be paying for.</p>
            </div>

            <Tabs defaultValue={comparisons[0].id} className="mt-12">
              <TabsList className="mb-10 flex h-auto flex-wrap justify-start gap-0 border-b border-border bg-transparent p-0">
                {comparisons.map((comparison) => (
                  <TabsTrigger key={comparison.id} value={comparison.id} className="rounded-none border-b-2 border-transparent bg-transparent px-4 py-3 text-sm text-muted-foreground shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none">
                    vs {comparison.competitor}
                  </TabsTrigger>
                ))}
              </TabsList>

              {comparisons.map((comparison) => (
                <TabsContent key={comparison.id} value={comparison.id} className="mt-0">
                  <article>
                    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{comparison.tagline}</p>
                        <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary-deep">{comparison.headline}</h3>
                      </div>
                      <p className="text-base leading-8 text-muted-foreground">{comparison.summary}</p>
                    </div>

                    <div className="mt-10 border-t border-border">
                      <div className="hidden grid-cols-2 gap-8 border-b border-border py-3 text-xs font-bold uppercase tracking-[0.14em] md:grid">
                        <span className="text-primary">EngageIQ.lk</span><span className="text-muted-foreground">{comparison.competitor}</span>
                      </div>
                      {comparison.points.map((point) => (
                        <div key={point.engage} className="grid gap-4 border-b border-border py-5 md:grid-cols-2 md:gap-8">
                          <div className="flex gap-3"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><p className="text-sm leading-6 text-foreground">{point.engage}</p></div>
                          <div className="flex gap-3"><X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" /><p className="text-sm leading-6 text-muted-foreground">{point.other}</p></div>
                        </div>
                      ))}
                    </div>

                    <blockquote className="mt-8 border-l-2 border-primary pl-5 font-display text-xl font-medium leading-8 text-primary-deep">“{comparison.verdict}”</blockquote>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Button onClick={() => navigate(user ? "/app" : "/auth")}>Try EngageIQ.lk free <ArrowRight /></Button>
                      <Button asChild variant="outline"><Link to="/demo">Book a demo</Link></Button>
                    </div>
                  </article>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        <section id="customers" className="scroll-mt-20 border-y border-border bg-card py-20 sm:py-24">
          <div className="mx-auto grid max-w-[1200px] gap-10 px-5 lg:grid-cols-[180px_1fr] lg:px-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Early adopter note</p>
            <div>
              <blockquote className="max-w-4xl font-display text-3xl font-medium leading-tight tracking-[-0.025em] text-primary-deep sm:text-4xl">“EngageIQ.lk tells me exactly which 5 leads to focus on each week. I stopped guessing — and started closing.”</blockquote>
              <div className="mt-8 flex items-center gap-4 border-t border-border pt-5">
                <span className="flex h-10 w-10 items-center justify-center bg-primary text-xs font-bold text-primary-foreground">AR</span>
                <div><p className="text-sm font-semibold">Ananya R.</p><p className="text-xs text-muted-foreground">Founder · Early adopter</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="section-kicker">Pricing</p>
                <h2 className="section-title mt-4">Simple plans that scale with your team.</h2>
                <p className="mt-5 text-lg text-muted-foreground">Start free. Upgrade when you're ready. Cancel anytime.</p>
              </div>
              <div className="inline-flex w-fit border border-border bg-card p-1" aria-label="Billing period">
                <button onClick={() => setAnnual(false)} aria-pressed={!annual} className={`px-5 py-2 text-sm font-medium transition-colors ${!annual ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>Monthly</button>
                <button onClick={() => setAnnual(true)} aria-pressed={annual} className={`flex items-center gap-2 px-5 py-2 text-sm font-medium transition-colors ${annual ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>Annual <span className={annual ? "text-primary-foreground/70" : "text-success"}>−20%</span></button>
              </div>
            </div>

            <div className="mt-14 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
              {tiers.map((tier) => (
                <article key={tier.name} className={`relative flex flex-col p-7 ${tier.highlight ? "bg-secondary/70" : "bg-card"}`}>
                  {tier.highlight && <div className="absolute inset-x-0 top-0 h-1 bg-primary" aria-hidden />}
                  <div className="mb-7">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-2xl font-semibold text-primary-deep">{tier.name}</h3>
                      {tier.highlight && <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">Most popular</span>}
                    </div>
                    <p className="mt-2 min-h-10 text-sm leading-6 text-muted-foreground">{tier.tagline}</p>
                  </div>
                  <div className="mb-7 border-y border-border py-6">
                    <div className="flex items-baseline gap-1"><span className="font-display text-5xl font-semibold tracking-tight text-primary-deep">{formatPrice(tier.monthly)}</span>{tier.monthly !== null && tier.monthly > 0 && <span className="text-sm text-muted-foreground">/mo</span>}</div>
                    <p className="mt-2 h-4 text-xs text-muted-foreground">{tier.monthly === null ? "Talk to sales for a custom quote" : tier.monthly === 0 ? "Free forever" : annual ? `Billed annually ($${Math.round(tier.monthly * (1 - ANNUAL_DISCOUNT) * 12)}/yr)` : "Billed monthly"}</p>
                  </div>
                  <Button className="mb-7 w-full" variant={tier.highlight ? "default" : "outline"} onClick={() => handleTierCta(tier)}>{tier.monthly && tier.monthly > 0 ? "Join the waitlist" : tier.cta}</Button>
                  <ul className="space-y-3 text-sm">
                    {tier.features.map((feature) => <li key={feature} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span className="leading-5 text-foreground/80">{feature}</span></li>)}
                  </ul>
                </article>
              ))}
            </div>

            <div className="mt-20 grid gap-8 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
              <div>
                <p className="section-kicker">Add-ons</p>
                <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary-deep">Top up any plan, anytime.</h3>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">Need more seats or AI credits? Stack add-ons without changing your plan.</p>
              </div>
              <div className="border-t border-border">
                {[
                  { icon: UserPlus, name: "Additional User Seat", price: "$8", unit: "/seat/mo", desc: "Add another teammate to your workspace." },
                  { icon: Workflow, name: "+1,000 AI Credits", price: "$15", unit: "/mo", desc: "Extra AI email and enrichment credits each month." },
                  { icon: TrendingUp, name: "+5,000 AI Credits", price: "$59", unit: "/mo", desc: "Best value for larger outreach campaigns." },
                ].map((addon) => (
                  <div key={addon.name} className="grid gap-4 border-b border-border py-6 sm:grid-cols-[1fr_140px] sm:items-center">
                    <div className="flex gap-4"><addon.icon className="mt-1 h-5 w-5 shrink-0 text-primary" /><div><p className="font-semibold text-primary-deep">{addon.name}</p><p className="mt-1 text-sm text-muted-foreground">{addon.desc}</p></div></div>
                    <p className="pl-9 sm:pl-0 sm:text-right"><span className="font-display text-3xl font-semibold text-primary-deep">{addon.price}</span><span className="ml-1 text-xs text-muted-foreground">{addon.unit}</span></p>
                  </div>
                ))}
                <p className="mt-5 text-xs leading-5 text-muted-foreground">Add-ons are managed from Settings → Billing after you sign up. Available on Starter & Pro plans.</p>
              </div>
            </div>
            <p className="mt-12 border-t border-border pt-6 text-xs leading-5 text-muted-foreground">Free plan is fully free — no card needed. Paid plans bill immediately and you can cancel anytime from billing. Local taxes added at checkout where required by law.</p>
          </div>
        </section>

        <section className="bg-primary-deep py-16 text-primary-foreground sm:py-20">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-5 lg:grid-cols-[1fr_auto] lg:items-end lg:px-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground/60">Your next step</p>
              <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">Start with the accounts worth your time.</h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-primary-foreground/65">Build your company profile, find matching accounts and keep every follow-up in one workspace.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" variant="secondary" className="h-12 px-6" onClick={() => navigate(user ? "/app" : "/auth")}>Get started free <ArrowRight /></Button>
              <Button size="lg" variant="outline" className="h-12 border-primary-foreground/30 bg-transparent px-6 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" onClick={() => navigate(user ? "/app" : "/auth?next=/#pricing")}>See plans</Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card py-10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <Logo />
            <div className="flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
              <Link to="/careers" className="hover:text-foreground">Careers</Link><Link to="/privacy" className="hover:text-foreground">Privacy</Link><Link to="/terms" className="hover:text-foreground">Terms</Link><Link to="/refund" className="hover:text-foreground">Refund</Link><a href="mailto:support@engageiqlk.com" className="hover:text-foreground">Support</a>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-6 border-t border-border pt-7 text-xs text-muted-foreground md:flex-row md:items-end">
            <address className="not-italic leading-relaxed"><span className="font-semibold text-foreground">EngageIQ.lk</span><br /><span className="font-medium text-foreground/90">HQ:</span> 275 New North Road, Islington #1772, London, N1 7AA, United Kingdom<br /><span className="font-medium text-foreground/90">R&D:</span> Colombo 10350, Sri Lanka<br /><a href="mailto:support@engageiqlk.com" className="underline-offset-2 hover:text-foreground hover:underline">support@engageiqlk.com</a></address>
            <p>© 2026 EngageIQ.lk. Built for revenue teams who refuse to settle.</p>
          </div>
        </div>
      </footer>
      <ChatWidget mode="support" />
      {welcomeOpen && <WelcomeSideCard open={welcomeOpen} onClose={() => setWelcomeOpen(false)} href={user ? "/app" : "/auth"} linkLabel={user ? "Open EngageIQ.lk" : "Sign up for free access"} />}
      <JoinWaitlistDialog open={waitlistOpen} onOpenChange={setWaitlistOpen} planLabel={waitlistPlan} />
    </div>
  );
}
