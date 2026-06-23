"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const CALENDLY_URL = "https://calendly.com/corkkam-info/30min";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}

function useCalendly() {
  useEffect(() => {
    const cssId = "calendly-widget-css";
    if (!document.getElementById(cssId)) {
      const link = document.createElement("link");
      link.id = cssId;
      link.rel = "stylesheet";
      link.href = "https://assets.calendly.com/assets/external/widget.css";
      document.head.appendChild(link);
    }

    const scriptId = "calendly-widget-js";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);
}

function openCalendly(event?: { preventDefault: () => void }) {
  event?.preventDefault();
  if (typeof window !== "undefined" && window.Calendly) {
    window.Calendly.initPopupWidget({ url: CALENDLY_URL });
  } else if (typeof window !== "undefined") {
    window.open(CALENDLY_URL, "_blank", "noopener,noreferrer");
  }
}

const services = [
  {
    number: "01",
    title: "Adopt an agent",
    label: "PLUG-AND-PLAY",
    description:
      "Start with a focused, ready-made product. Minimal setup, immediate value, and a clear path to production.",
    detail: "Support · Reception · Agent builder",
  },
  {
    number: "02",
    title: "Build your own",
    label: "CUSTOM AGENTS",
    description:
      "We design around your workflow, data, and systems when off-the-shelf cannot reach the edge cases.",
    detail: "Discovery · Prototype · Production",
  },
  {
    number: "03",
    title: "Keep it sharp",
    label: "MANAGED OPERATIONS",
    description:
      "Monitoring, model updates, evaluations, and cost optimization after launch—because production never stands still.",
    detail: "Observe · Improve · Control",
  },
];

const products = [
  {
    name: "Customer Support Agent",
    status: "PRIORITY ACCESS",
    copy: "Resolves common questions across chat and email, then hands complex cases to your team with full context.",
    signal: "92% auto-triage",
    icon: "CS",
  },
  {
    name: "AI Receptionist",
    status: "BETA ACCESS",
    copy: "Answers calls and messages, books appointments, and keeps clinics responsive around the clock.",
    signal: "24 / 7 coverage",
    icon: "AR",
  },
  {
    name: "Agent Builder Studio",
    status: "EARLY ACCESS",
    copy: "A practical workspace to assemble, test, evaluate, and ship agents without starting from a blank screen.",
    signal: "Ship in days",
    icon: "AB",
  },
];

const safeguards = [
  ["Prompt injection", "Guarded"],
  ["Sensitive data", "Isolated"],
  ["Model spend", "Routed"],
  ["Edge cases", "Evaluated"],
  ["Real systems", "Integrated"],
  ["Ownership", "Documented"],
];

const buildStages = [
  {
    time: "DAY 0",
    title: "Opportunity call",
    copy: "We scope the workflow, integrations, risks, and fastest path to useful.",
  },
  {
    time: "WEEK 1",
    title: "Working build",
    copy: "A real first iteration in your hands so you can validate fit before scaling.",
  },
  {
    time: "WEEKS 6–8",
    title: "Production",
    copy: "Secured, integrated, monitored, documented, and live with your team.",
  },
];

const industries = [
  {
    label: "WRITERS & CREATORS",
    title: "Make more. Admin less.",
    copy: "Draft, repurpose, and triage audience replies while protecting the work only you can do.",
  },
  {
    label: "CLINICS",
    title: "Never miss the call.",
    copy: "An always-on receptionist that answers patients and manages appointments without a full voicemail.",
  },
  {
    label: "LEAN OPS TEAMS",
    title: "Operate like a larger team.",
    copy: "Support and back-office agents absorb repetitive work without adding another queue to manage.",
  },
];

const agentMoments = [
  {
    input: "Book the earliest appointment",
    output: "Tuesday · 10:30 confirmed",
    context: "AI RECEPTIONIST",
  },
  {
    input: "Where is my order?",
    output: "Resolved with live tracking",
    context: "SUPPORT AGENT",
  },
  {
    input: "Turn this call into a brief",
    output: "Draft shared with the team",
    context: "CUSTOM AGENT",
  },
];

function Logo({ iconOnly = false }: { iconOnly?: boolean }) {
  return (
    <span className="logo">
      <span className="logo-orbit" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {!iconOnly && <span>Corkkam</span>}
    </span>
  );
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function ProductionLoop() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const moment = agentMoments[active];

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % agentMoments.length),
      4300,
    );
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <motion.div
      className="production-loop"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="loop-halo" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="loop-orbit orbit-outer" aria-hidden="true">
        <span className="orbit-node node-security">SECURE</span>
        <span className="orbit-node node-cost">COST</span>
        <span className="orbit-node node-eval">EVAL</span>
        <span className="orbit-node node-data">DATA</span>
      </div>
      <div className="loop-orbit orbit-inner" aria-hidden="true" />
      <div className="loop-core">
        <div className="core-brand"><Logo iconOnly /></div>
        <span>PRODUCTION</span>
        <strong>Agent online</strong>
        <small><i /> 99.9% healthy</small>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          className="loop-input"
          key={`input-${moment.input}`}
          initial={reduceMotion ? false : { opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 12 }}
          transition={{ duration: 0.45 }}
        >
          <span>RAW REQUEST</span>
          <p>“{moment.input}”</p>
          <small>{moment.context}</small>
        </motion.div>
      </AnimatePresence>
      <div className="loop-path path-in" aria-hidden="true"><i /></div>
      <div className="loop-path path-out" aria-hidden="true"><i /></div>
      <AnimatePresence mode="wait">
        <motion.div
          className="loop-output"
          key={`output-${moment.output}`}
          initial={reduceMotion ? false : { opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.45, delay: 0.15 }}
        >
          <span>VERIFIED ACTION</span>
          <p>{moment.output}</p>
          <small><i /> Completed safely</small>
        </motion.div>
      </AnimatePresence>
      <div className="loop-caption">
        <span>INPUT</span>
        <div>
          {agentMoments.map((item, index) => (
            <button
              key={item.context}
              className={index === active ? "active" : ""}
              onClick={() => setActive(index)}
              aria-label={`Show ${item.context.toLowerCase()} example`}
            />
          ))}
        </div>
        <span>OUTCOME</span>
      </div>
      <div className="loop-metrics">
        <div>
          <span>LATENCY</span>
          <strong>0.8s</strong>
        </div>
        <div>
          <span>GUARDS</span>
          <strong>06 / 06</strong>
        </div>
        <div>
          <span>OWNERSHIP</span>
          <strong>Yours</strong>
        </div>
      </div>
    </motion.div>
  );
}

function ContactForm() {
  return (
    <div className="contact-cta">
      <button className="primary-button" type="button" onClick={openCalendly}>
        Book your 30-minute assessment
        <Arrow />
      </button>
    </div>
  );
}

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function App() {
  const reduceMotion = useReducedMotion();
  useCalendly();

  return (
    <main>
      <nav>
        <a href="#" aria-label="Corkkam home"><Logo /></a>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#products">Agents</a>
          <a href="#process">Process</a>
        </div>
        <a className="nav-button" href={CALENDLY_URL} onClick={openCalendly}>Start a project <Arrow /></a>
      </nav>

      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow glow-one" aria-hidden="true" />
        <div className="hero-glow glow-two" aria-hidden="true" />
        <div className="hero-layout">
          <motion.div
            className="hero-copy"
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } },
            }}
          >
            <motion.div className="eyebrow" variants={reveal}>
              <i /> PRODUCTION-GRADE AI AGENTS
            </motion.div>
            <motion.h1 variants={reveal}>
              Your workflow,
              <br />
              <em>now alive.</em>
            </motion.h1>
            <motion.p variants={reveal}>
              We turn repetitive business work into secure agents that reason,
              act, and keep getting better—without becoming another system to manage.
            </motion.p>
            <motion.div className="hero-actions" variants={reveal}>
              <a className="primary-button" href={CALENDLY_URL} onClick={openCalendly}>Find your first agent <Arrow /></a>
              <a className="text-button" href="#services">How we make it safe <span>↓</span></a>
            </motion.div>
            <motion.div className="hero-proof" variants={reveal}>
              <span>WORKING IN <b>1 WEEK</b></span>
              <i />
              <span>PRODUCTION IN <b>6–8</b></span>
            </motion.div>
          </motion.div>
          <ProductionLoop />
        </div>
        <div className="hero-marquee" aria-hidden="true">
          <div>
            <span>SECURE BY DESIGN</span><i />
            <span>COST UNDER CONTROL</span><i />
            <span>WIRED TO YOUR SYSTEMS</span><i />
            <span>FULLY YOURS</span><i />
            <span>SECURE BY DESIGN</span><i />
            <span>COST UNDER CONTROL</span><i />
            <span>WIRED TO YOUR SYSTEMS</span><i />
            <span>FULLY YOURS</span><i />
          </div>
        </div>
      </section>

      <section className="section gap-section">
        <motion.div
          className="gap-intro"
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={reveal}
        >
          <span className="section-index">01 / THE GAP WE CLOSE</span>
          <h2>A demo can impress.<br /><em>Production must endure.</em></h2>
          <p>
            Under real load, agents meet sensitive data, unpredictable users,
            edge cases, and rising token bills. That is where our work begins.
          </p>
        </motion.div>
        <div className="gap-machine">
          <div className="prototype-card">
            <span>MVP / POC</span>
            <strong>Looks finished</strong>
            <ul>
              <li>Open and trusting</li>
              <li>Happy path only</li>
              <li>Unpredictable spend</li>
            </ul>
          </div>
          <div className="machine-track" aria-hidden="true">
            <span>HARDEN</span>
            <i />
            <span>INTEGRATE</span>
            <i />
            <span>EVALUATE</span>
          </div>
          <div className="production-card">
            <span>PRODUCTION / CORKKAM</span>
            <strong>Built to operate</strong>
            <ul>
              <li>Guarded and isolated</li>
              <li>Monitored with fallbacks</li>
              <li>Cost-routed and cached</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-head">
          <div>
            <span className="section-index">02 / WAYS TO WORK</span>
            <h2>Start where you are.<br />Build what you need.</h2>
          </div>
          <p>Three clear ways in. One production standard throughout.</p>
        </div>
        <div className="service-list">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={reduceMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: index * 0.08 }}
            >
              <span className="service-number">{service.number}</span>
              <div className="service-title">
                <small>{service.label}</small>
                <h3>{service.title}</h3>
              </div>
              <p>{service.description}</p>
              <span className="service-detail">{service.detail}</span>
              <Arrow />
            </motion.article>
          ))}
        </div>
      </section>

      <section className="product-section" id="products">
        <div className="section product-inner">
          <div className="product-copy">
            <span className="section-index">03 / AGENTS IN DEVELOPMENT</span>
            <h2>Ready-made intelligence.<br />Real business jobs.</h2>
            <p>
              Focused agents designed around outcomes, not novelty. Partner
              early for priority access and a voice in what ships.
            </p>
            <div className="product-tabs" role="list" aria-label="Available agents">
              {products.map((product, index) => (
                <button
                  key={product.name}
                  className={index === 0 ? "active" : ""}
                  onClick={(event) => {
                    document.querySelectorAll(".product-tabs button").forEach((button) => button.classList.remove("active"));
                    event.currentTarget.classList.add("active");
                    document.getElementById(`product-${index}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                  }}
                >
                  <span>{product.icon}</span>
                  {product.name}
                </button>
              ))}
            </div>
          </div>
          <div className="product-stack">
            {products.map((product, index) => (
              <article className="product-card" id={`product-${index}`} key={product.name}>
                <div className="product-card-top">
                  <span>{product.status}</span>
                  <i>{product.icon}</i>
                </div>
                <h3>{product.name}</h3>
                <p>{product.copy}</p>
                <div className="product-signal">
                  <span>OUTCOME SIGNAL</span>
                  <strong>{product.signal}</strong>
                  <div className="signal-bars" aria-hidden="true">
                    {Array.from({ length: 18 }).map((_, bar) => <i key={bar} />)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section safeguards-section">
        <div className="section-head">
          <div>
            <span className="section-index">04 / PRODUCTION DISCIPLINE</span>
            <h2>The invisible work<br />that makes AI dependable.</h2>
          </div>
          <p>No magic dust. Just careful engineering around the model.</p>
        </div>
        <div className="safeguard-board">
          <div className="board-header">
            <span>PRODUCTION READINESS</span>
            <span>ALL SYSTEMS NOMINAL</span>
          </div>
          <div className="safeguard-grid">
            {safeguards.map(([name, status], index) => (
              <motion.div
                key={name}
                initial={reduceMotion ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <span>0{index + 1}</span>
                <p>{name}</p>
                <b><i /> {status}</b>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section">
          <div className="process-title">
            <span className="section-index">05 / HOW FAST WE MOVE</span>
            <h2>Working in a week.<br /><em>Production in 6–8.</em></h2>
          </div>
          <div className="timeline">
            <div className="timeline-line" aria-hidden="true"><i /></div>
            {buildStages.map((stage, index) => (
              <article key={stage.time}>
                <span className="timeline-dot">{index + 1}</span>
                <small>{stage.time}</small>
                <h3>{stage.title}</h3>
                <p>{stage.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section audience-section">
        <div className="section-head">
          <div>
            <span className="section-index">06 / BUILT FOR THE WORK</span>
            <h2>Small teams.<br />Unfair leverage.</h2>
          </div>
          <p>We start with workflows where an agent can create visible capacity fast.</p>
        </div>
        <div className="industry-grid">
          {industries.map((industry, index) => (
            <article key={industry.label}>
              <div className={`industry-orb orb-${index + 1}`} aria-hidden="true"><i /></div>
              <span>{industry.label}</span>
              <h3>{industry.title}</h3>
              <p>{industry.copy}</p>
              <Arrow />
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-glow" aria-hidden="true" />
        <div className="contact-inner">
          <span className="section-index">YOUR FIRST AGENT</span>
          <h2>Bring us the workflow<br />that keeps coming back.</h2>
          <p>
            In 30 minutes, we’ll map the use case, the risks, and the fastest
            path to a working agent.
          </p>
          <ContactForm />
          <small>Free opportunity assessment · No pitch-deck theatre</small>
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <div>
            <Logo />
            <p>AI agents built for production, not applause.</p>
          </div>
          <div>
            <span>EXPLORE</span>
            <a href="#services">Services</a>
            <a href="#products">Agents</a>
            <a href="#process">Process</a>
          </div>
          <div>
            <span>CONTACT</span>
            <a href="mailto:hello@corkkamdigital.com">hello@corkkamdigital.com</a>
            <a href={CALENDLY_URL} onClick={openCalendly}>Book an assessment</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Corkkam Digital</span>
          <span>Secure · Reliable · Cost-controlled</span>
        </div>
      </footer>
    </main>
  );
}

export default App;
