  import React, { useState } from 'react'

  function Logo() {
    return (
      <a className="logo" href="#">
        <img src="/logo.svg" alt="NexIQ logo" width="28" height="28" />
        <span>NexIQ</span>
      </a>
    )
  }

  function Header() {
    const [open, setOpen] = useState(false)
    return (
      <header className="header">
        <div className="container">
          <Logo />
          <nav className={open ? 'nav open' : 'nav'} aria-label="Primary">
            <a href="#overview">Overview</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#targets">Users</a>
            <a href="#why">Why NexIQ</a>
            <a href="#pricing">Pricing</a>
            <a href="#roadmap">Roadmap</a>
            <a className="btn small primary" href="#cta">Get started</a>
          </nav>
          <button className="hamburger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(v => !v)}>
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>
    )
  }

  function Hero() {
    return (
      <section className="hero" id="home">
        <div className="container">
          <div className="hero-copy">
            <p className="eyebrow">All‑in‑One Marketing OS</p>
            <h1>Ship campaigns faster.<br/>Grow smarter.</h1>
            <p className="sub">Plan, launch, and optimize across channels with one modern stack—analytics, automations, and AI baked in.</p>
            <div className="cta-row" id="cta">
              <a className="btn primary xl" href="#">Start free trial</a>
              <a className="btn ghost xl" href="#pricing">See pricing</a>
            </div>
            <p className="note">No credit card required • 14‑day free trial • Cancel anytime</p>
            <div className="logos" aria-label="Trusted by">
              <img src="/logo-mini-1.svg" alt="ArcJet" />
              <img src="/logo-mini-2.svg" alt="Flux" />
              <img src="/logo-mini-3.svg" alt="Vanta" />
              <img src="/logo-mini-4.svg" alt="Linear" />
              <img src="/logo-mini-5.svg" alt="Clubhouse" />
            </div>
          </div>
          <div className="hero-panel" id="showcase" role="img" aria-label="NexIQ dashboard preview">
            <div className="panel-titlebar">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
              <span className="title">campaigns/launch-q4</span>
            </div>
            <div className="panel-body">
              <div className="code">
  {`POST /api/v1/campaigns
  Authorization: Bearer <token>

  {
    "name": "Q4 Launch",
    "channels": ["email", "ads", "social"],
    "audience": "segment: power-users",
    "budget": 25000,
    "ai_optimize": true
  }`}
              </div>
              <div className="metrics">
                <div><span className="kpi">+42%</span><span className="kpi-label">CTR</span></div>
                <div><span className="kpi">2.3x</span><span className="kpi-label">ROAS</span></div>
                <div><span className="kpi">−18%</span><span className="kpi-label">CAC</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  function Overview() {
    return (
      <section className="section" id="overview">
        <div className="container narrow">
          <h2>📑 NexIQ — Product Overview</h2>
          <p className="lead">
            NexIQ is an all‑in‑one marketing and sales platform designed for Indian businesses. It combines funnels, email automation, a lightweight CRM, and UPI‑ready billing into a single, easy‑to‑use tool. Instead of juggling multiple SaaS apps, NexIQ gives founders, freelancers, and small teams one dashboard to manage growth.
          </p>
        </div>
      </section>
    )
  }

  function Capabilities() {
    const caps = [
      {
        title: "Funnel Builder",
        points: [
          "Drag‑and‑drop pages: Launch high‑converting landing pages without coding.",
          "Templates: Ready‑to‑use designs tailored for Indian audiences.",
          "Analytics: Track page views, leads, and conversions in real time."
        ]
      },
      {
        title: "Email Campaigns & Automation",
        points: [
          "Broadcasts: Send announcements, promotions, or newsletters to all contacts.",
          "Drip Sequences: Automate nurture campaigns (welcome series, follow‑ups).",
          "Metrics: Measure open rates, clicks, and engagement easily."
        ]
      },
      {
        title: "Mini‑CRM",
        points: [
          "Contact Management: Store leads, customers, and their interactions.",
          "Pipeline View: Track deals visually through stages.",
          "Tags & Segments: Organize audiences for targeted campaigns."
        ]
      },
      {
        title: "UPI‑Ready Billing (India‑first)",
        points: [
          "UPI Payments: Collect via GPay, PhonePe, Paytm, BHIM, and more.",
          "Subscriptions: Enable recurring with UPI Autopay (coming soon).",
          "Simple Pricing Plans: Offer free, starter, and pro tiers to your customers."
        ]
      },
      {
        title: "Analytics Dashboard",
        points: [
          "Funnels: See visits → leads → conversions.",
          "Emails: Track delivery, open, and click‑through.",
          "Revenue: Monitor payments, refunds, and churn."
        ]
      }
    ]
    return (
      <section className="features" id="capabilities">
        <div className="container">
          <h2>✨ Key Capabilities</h2>
          <div className="grid grid-2">
            {caps.map((c, i) => (
              <article className="card" key={i}>
                <h3>{c.title}</h3>
                <ul className="bullet">
                  {c.points.map((p, j) => <li key={j}>{p}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    )
  }

  function Targets() {
    const users = [
      ["Freelancers", "Sell courses, consulting, or digital products."],
      ["SMEs", "Replace multiple marketing tools with one affordable platform."],
      ["Startups", "Quickly test and scale customer acquisition funnels."]
    ]
    return (
      <section className="section" id="targets">
        <div className="container">
          <h2>👥 Target Users</h2>
          <div className="pill-list">
            {users.map(([u, d], i) => (
              <div className="pill" key={i}>
                <strong>{u}:</strong> {d}
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  function Why() {
    const points = [
      ["🇮🇳 Built for India", "UPI‑first billing (Stripe isn’t fully available in India)."],
      ["🧩 All‑in‑one", "Funnels, email, CRM, payments — no context switching."],
      ["⚡ Lightweight", "Modern UI, no heavy enterprise complexity."],
      ["💸 Affordable", "Free forever plan + low‑cost paid tiers."]
    ]
    return (
      <section className="section" id="why">
        <div className="container">
          <h2>💡 Why NexIQ?</h2>
          <div className="why-grid">
            {points.map(([h, s], i) => (
              <article className="why" key={i}>
                <h3>{h}</h3>
                <p>{s}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    )
  }
  // 👇 add this just before function Pricing() { ... }
  function useSubscribe() {
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState("");

    async function subscribe(planId) {
      try {
        setError(""); setLoading(true);
        const res = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plan: planId })
        });
        if (!res.ok) throw new Error(`Checkout failed (${res.status})`);
        const data = await res.json();
        if (data?.checkoutUrl) {
          window.location.href = data.checkoutUrl; // redirect to provider
        } else {
          throw new Error("Missing checkoutUrl");
        }
      } catch (e) {
        console.error(e);
        setError(e.message || "Something went wrong");
        alert("Unable to start checkout: " + (e.message || "try again"));
      } finally {
        setLoading(false);
      }
    }
    return { subscribe, loading, error };
  }


  function Pricing() {
    const { subscribe, loading } = useSubscribe();

    const tiers = [
      {
        name: "Free",
        price: "₹0",
        period: "/mo",
        desc: "500 contacts, 1 funnel, basic email.",
        planId: "free",
        cta: "Start free",
        features: ["500 contacts", "1 funnel", "Basic email"]
      },
      {
        name: "Starter",
        price: "₹29",
        period: "/mo",
        desc: "2,000 contacts, unlimited funnels, drip campaigns, UPI billing.",
        planId: "starter-monthly",
        cta: "Choose Starter",
        featured: true,
        features: ["2,000 contacts", "Unlimited funnels", "Drip campaigns", "UPI billing"]
      },
      {
        name: "Pro",
        price: "₹79",
        period: "/mo",
        desc: "Priority support, advanced automations, team seats (future).",
        planId: "pro-monthly",
        cta: "Go Pro",
        features: ["Priority support", "Advanced automations", "Team seats (future)"]
      }
    ];

    return (
      <section className="pricing" id="pricing">
        <div className="container">
          <h2>📊 Pricing</h2>
          <p className="lead">Start free, upgrade when you’re ready.</p>
          <div className="tiers">
            {tiers.map((t, i) => (
              <div className={t.featured ? "tier featured" : "tier"} key={i}>
                <h3>{t.name}</h3>
                <p className="price">
                  <span className="price-main">{t.price}</span>
                  <span className="price-period">{t.period}</span>
                </p>
                <p className="tier-desc">{t.desc}</p>

                <ul className="tier-list">
                  {(t.features || []).map((f, j) => <li key={j}>{f}</li>)}
                </ul>

                <button
                  type="button"
                  className={t.featured ? "btn primary full" : "btn ghost full"}
                  onClick={() => subscribe(t.planId)}
                  disabled={loading}
                >
                  {loading ? "Processing..." : t.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }


  function Roadmap() {
    const items = [
      ["Integrations", "WhatsApp campaigns, Zapier/Make connectors."],
      ["AI Assistance", "Auto‑generate funnel copy, subject lines, and follow‑up emails."],
      ["Team Features", "Multi‑user roles and permissions."],
      ["UPI Autopay", "True recurring billing for subscriptions."]
    ]
    return (
      <section className="section" id="roadmap">
        <div className="container">
          <h2>🔮 Roadmap</h2>
          <ol className="timeline">
            {items.map(([h, s], i) => (
              <li key={i}>
                <h4>{h}</h4>
                <p>{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
  }

  function Proof() {
    return (
      <section className="section" id="proof">
        <div className="container narrow">
          <h2>✅ Proof‑of‑Value</h2>
          <p className="lead">
            Problem solved: Indian businesses need a Stripe‑alternative that bundles growth tools.
          </p>
          <div className="compare">
            <div className="compare-card">
              <h4>Others</h4>
              <ul className="bullet">
                <li>Razorpay/Cashfree: payments only</li>
                <li>Mailchimp: email only</li>
                <li>Zoho: bloated & complex</li>
              </ul>
            </div>
            <div className="compare-card highlight">
              <h4>NexIQ</h4>
              <ul className="bullet">
                <li>Simple, unified, India‑first</li>
                <li>Funnels + Email + CRM + UPI</li>
                <li>Save 60–70% vs 3–4 separate tools</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    )
  }

  function Footer() {
    return (
      <footer className="footer">
        <div className="container footgrid">
          <div className="brand">
            <Logo />
            <p>© {new Date().getFullYear()} NexIQ, Inc.</p>
            <p className="mute">Made with ❤️ for marketers who ship.</p>
          </div>
          <nav aria-label="Footer">
            <h4>Product</h4>
            <a href="#overview">Overview</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#pricing">Pricing</a>
            <a href="#roadmap">Roadmap</a>
          </nav>
          <nav aria-label="Company">
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Careers</a>
            <a href="#">Blog</a>
            <a href="#">Contact</a>
          </nav>
          <nav aria-label="Legal">
            <h4>Legal</h4>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Security</a>
          </nav>
        </div>
      </footer>
    )
  }

  export default function App() {
    return (
      <>
        <Header />
        <main>
          <Hero />
          <Overview />
          <Capabilities />
          <Targets />
          <Why />
          <Pricing />
          <Roadmap />
          <Proof />
        </main>
        <Footer />
      </>
    )
  }
