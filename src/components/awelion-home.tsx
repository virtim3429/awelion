import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Blocks,
  Bot,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  Factory,
  HeartPulse,
  Home,
  Instagram,
  Layers3,
  Linkedin,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Server,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Truck,
  Workflow,
  X,
  Zap,
} from "lucide-react";

import { Button, type ButtonProps } from "@/components/ui/button";
import awelionLogo from "@/assets/awelion-logo.png.asset.json";

const serviceLinks = [
  "Software & Web Development",
  "ERP & CRM",
  "AI & Automation",
  "Mobile Apps",
  "Cloud & DevOps",
  "SEO & Digital Growth",
];

const capabilityItems = [
  { label: "Custom Software", icon: Code2 },
  { label: "AI & Automation", icon: Bot },
  { label: "ERP & CRM", icon: Workflow },
  { label: "Cloud & DevOps", icon: Cloud },
  { label: "Mobile Apps", icon: Smartphone },
];

const aboutCards = [
  {
    title: "Custom Software",
    description: "Digital platforms and applications shaped around the way you work.",
    icon: Code2,
  },
  {
    title: "AI & Automation",
    description: "Smarter business operations, with practical automation at the core.",
    icon: Sparkles,
  },
  {
    title: "ERP & CRM",
    description: "Connected business systems that bring important work together.",
    icon: Blocks,
  },
  {
    title: "Cloud & DevOps",
    description: "Reliable digital infrastructure built to support change and growth.",
    icon: Cloud,
  },
];

const coreServices = [
  {
    title: "Software & Web Development",
    description: "Build digital products around your customers and operations.",
    icon: Code2,
    items: ["Custom Software", "Web Applications", "E-commerce", "SaaS Products", "API Integrations"],
  },
  {
    title: "ERP, CRM & Business Solutions",
    description: "Bring essential business processes into connected systems.",
    icon: Layers3,
    items: ["Custom ERP", "CRM", "Inventory Management", "Workflow Management", "ERPNext"],
  },
  {
    title: "AI & Business Automation",
    description: "Make everyday work more connected, consistent and efficient.",
    icon: Bot,
    items: ["AI Automation", "AI Chatbots", "AI Agents", "Workflow Automation", "Data Processing"],
  },
  {
    title: "Mobile App Development",
    description: "Create useful mobile experiences for the people you serve.",
    icon: Smartphone,
    items: ["Android", "iOS", "Flutter", "Cross-Platform", "App Support"],
  },
  {
    title: "Cloud, DevOps & IT Infrastructure",
    description: "Keep your digital foundations ready for what comes next.",
    icon: Cloud,
    items: ["AWS Cloud", "Cloud Migration", "DevOps & CI/CD", "Server Management", "Security"],
  },
  {
    title: "Digital Growth & Marketing",
    description: "Help the right people find and engage with your business.",
    icon: BarChart3,
    items: ["SEO", "International SEO", "Performance Marketing", "Google & Meta Ads", "Analytics"],
  },
];

const industries = [
  { title: "Manufacturing", icon: Factory },
  { title: "Healthcare", icon: HeartPulse },
  { title: "E-commerce", icon: ShoppingCart },
  { title: "Real Estate", icon: Home },
  { title: "Logistics", icon: Truck },
  { title: "Professional Services", icon: Briefcase },
];

const reasons = [
  {
    title: "Business-focused solutions",
    description: "Technology decisions start with your goals and day-to-day needs.",
    icon: Briefcase,
  },
  {
    title: "Transparent communication",
    description: "Clear conversations and shared visibility throughout the work.",
    icon: MessageCircle,
  },
  {
    title: "Technical expertise",
    description: "A broad technology toolkit, applied to the problem at hand.",
    icon: Zap,
  },
  {
    title: "Long-term support",
    description: "Ongoing care to help your solutions adapt as your business changes.",
    icon: ShieldCheck,
  },
];

const technologies = [
  "Next.js",
  "React",
  "Node.js",
  "Laravel",
  "PHP",
  "WordPress",
  "Strapi",
  "PostgreSQL",
  "MySQL",
  "AWS",
  "Cloudflare",
  "Flutter",
  "ERPNext",
];

const workSteps = [
  {
    title: "Discovery & Strategy",
    description: "Understand your goals, users and current challenges.",
  },
  {
    title: "Planning & Design",
    description: "Shape a clear plan and design around real needs.",
  },
  {
    title: "Development & Implementation",
    description: "Build and integrate the agreed solution in considered steps.",
  },
  {
    title: "Testing & Deployment",
    description: "Check the details and prepare your solution for launch.",
  },
  {
    title: "Support & Optimization",
    description: "Keep improving as your team and priorities evolve.",
  },
];

const insights = [
  {
    category: "AI & Automation",
    title: "How AI Automation Reduces Operating Costs",
  },
  {
    category: "ERP & Business Systems",
    title: "Choosing Between Custom ERP and Off-the-Shelf Software",
  },
  {
    category: "Software Development",
    title: "Custom Software vs SaaS: What Fits Your Business?",
  },
];

const testimonialSlots = [1, 2, 3];

function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ActionLink({
  href,
  children,
  variant = "default",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonProps["variant"];
  className?: string;
}) {
  return (
    <Button asChild size="lg" variant={variant} className={`action-link ${className}`}>
      <a href={href}>{children}</a>
    </Button>
  );
}

function BrandMark({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className={`brand-mark${onDark ? " brand-mark-on-dark" : ""}`}>
      <img src={awelionLogo.url} alt="Awelion Tech" />
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading${centered ? " section-heading-centered" : ""}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {description ? <p className="section-intro">{description}</p> : null}
    </div>
  );
}

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => setIsScrolled(window.scrollY > 24);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  const closeMobileMenu = () => setMobileOpen(false);
  const headerClass = isScrolled ? "site-header site-header-scrolled" : "site-header site-header-on-hero";

  return (
    <>
      <header className={headerClass}>
        <div className="header-inner page-shell">
          <a className="brand-link" href="#home" aria-label="Awelion Tech home">
            <BrandMark onDark={!isScrolled} />
          </a>

          <nav className="desktop-navigation" aria-label="Main navigation">
            <a className="nav-link" href="#home">Home</a>
            <div
              className="services-navigation"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Button
                variant="ghost"
                className="nav-control"
                aria-haspopup="true"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((open) => !open)}
              >
                Services <ChevronDown aria-hidden="true" className="nav-chevron" />
              </Button>
              <div
                className={`services-dropdown${servicesOpen ? " is-open" : ""}`}
                aria-hidden={!servicesOpen}
              >
                {serviceLinks.map((label) => (
                  <a key={label} href="#services" onClick={() => setServicesOpen(false)}>
                    {label}<ArrowUpRight aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
            <a className="nav-link" href="#industries">Industries</a>
            <a className="nav-link" href="#work">Our Work</a>
            <a className="nav-link" href="#about">About Us</a>
            <a className="nav-link" href="#insights">Insights</a>
          </nav>

          <div className="header-actions">
            <span className="language-label" aria-label="Language: English">EN</span>
            <ActionLink href="#contact" className="header-cta">
              Discuss Your Project <ArrowUpRight aria-hidden="true" />
            </ActionLink>
            <Button
              variant="ghost"
              size="icon"
              className="menu-toggle"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
      </header>

      {mobileOpen ? (
        <div className="mobile-drawer" id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Main navigation">
          <div className="mobile-drawer-header page-shell">
            <BrandMark />
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close navigation menu"
              onClick={closeMobileMenu}
            >
              <X aria-hidden="true" />
            </Button>
          </div>
          <nav className="mobile-navigation page-shell" aria-label="Mobile navigation">
            {[
              ["Home", "#home"],
              ["Services", "#services"],
              ["Industries", "#industries"],
              ["Our Work", "#work"],
              ["About Us", "#about"],
              ["Insights", "#insights"],
            ].map(([label, href]) => (
              <a key={label} href={href} onClick={closeMobileMenu}>
                {label}<ArrowUpRight aria-hidden="true" />
              </a>
            ))}
            <div className="mobile-services-list" aria-label="Services">
              {serviceLinks.map((label) => (
                <a key={label} href="#services" onClick={closeMobileMenu}>{label}</a>
              ))}
            </div>
            <ActionLink href="#contact" className="mobile-cta" onClick={closeMobileMenu}>
              Discuss Your Project <ArrowUpRight aria-hidden="true" />
            </ActionLink>
          </nav>
        </div>
      ) : null}
    </>
  );
}

function HeroDashboard() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="dashboard-stage"
      animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      aria-label="Illustration of connected business software and AI workflows"
      role="img"
    >
      <div className="dashboard-shell">
        <div className="dashboard-topbar">
          <div className="dashboard-window-dots" aria-hidden="true"><i /><i /><i /></div>
          <span>awelion / workspace</span>
          <span className="dashboard-status"><i /> Connected</span>
        </div>
        <div className="dashboard-layout">
          <div className="dashboard-rail" aria-hidden="true">
            <span className="rail-logo"><Layers3 /></span>
            <span className="rail-item is-active"><BarChart3 /></span>
            <span className="rail-item"><Workflow /></span>
            <span className="rail-item"><Database /></span>
            <span className="rail-item"><SettingsGlyph /></span>
          </div>
          <div className="dashboard-content">
            <div className="dashboard-heading">
              <div>
                <p className="dashboard-kicker">CONNECTED SYSTEMS</p>
                <h3>Business overview</h3>
              </div>
              <span className="dashboard-date">Workspace view</span>
            </div>
            <div className="dashboard-cards-row">
              <div className="dashboard-panel chart-panel">
                <div className="panel-heading">
                  <span>Operations at a glance</span>
                  <span className="panel-menu">•••</span>
                </div>
                <div className="chart-legend"><i /> Connected workflows</div>
                <svg className="dashboard-chart" viewBox="0 0 360 142" fill="none" aria-hidden="true">
                  <path className="chart-grid-line" d="M0 24H360M0 62H360M0 100H360M0 138H360" />
                  <path className="chart-area" d="M0 112C32 109 40 77 70 82S112 100 143 67 194 83 221 52 267 65 295 40 329 48 360 16V142H0V112Z" />
                  <path className="chart-line" d="M0 112C32 109 40 77 70 82S112 100 143 67 194 83 221 52 267 65 295 40 329 48 360 16" />
                  <circle className="chart-point" cx="295" cy="40" r="4" />
                </svg>
                <div className="chart-axis"><span>Workflows</span><span>Systems</span><span>Teams</span><span>Insights</span></div>
              </div>
              <div className="dashboard-panel assistant-panel">
                <div className="assistant-icon"><Bot aria-hidden="true" /></div>
                <p className="assistant-label">AI ASSISTANT</p>
                <p className="assistant-title">How can I help your team?</p>
                <div className="assistant-input"><span>Ask about your workflow</span><ArrowUpRight aria-hidden="true" /></div>
                <div className="assistant-suggestions"><span>Summarise activity</span><span>Find a process</span></div>
              </div>
            </div>
            <div className="dashboard-panel workflow-panel">
              <div className="panel-heading"><span>Workflow connections</span><span className="workflow-edit">WORKFLOW MAP</span></div>
              <div className="workflow-map">
                <svg viewBox="0 0 480 74" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M62 36H175M205 36H300M330 36H418" />
                </svg>
                <div className="workflow-node"><span><Layers3 /></span><small>Request</small></div>
                <div className="workflow-node"><span><Workflow /></span><small>Process</small></div>
                <div className="workflow-node"><span><Bot /></span><small>Automate</small></div>
                <div className="workflow-node"><span><Database /></span><small>Connect</small></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="floating-note note-top"><span className="floating-note-icon"><Workflow /></span><span><b>Systems that work together</b><small>One connected view</small></span></div>
      <div className="floating-note note-bottom"><span className="floating-note-icon note-ai"><Sparkles /></span><span><b>Built for your business</b><small>Technology with purpose</small></span></div>
    </motion.div>
  );
}

function SettingsGlyph() {
  return <span className="settings-glyph" aria-hidden="true">•••</span>;
}

function ServiceCard({
  title,
  description,
  icon: Icon,
  items,
}: (typeof coreServices)[number]) {
  return (
    <article className="service-card lift-card">
      <div className="service-card-top">
        <span className="service-icon"><Icon aria-hidden="true" /></span>
        <ArrowUpRight className="service-card-arrow" aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p className="service-description">{description}</p>
      <ul className="service-list">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <a className="text-link" href="#contact">Learn more <ArrowRight aria-hidden="true" /></a>
    </article>
  );
}

function PortfolioVisual({ index }: { index: number }) {
  return (
    <div className={`portfolio-visual portfolio-visual-${index}`} aria-hidden="true">
      <div className="portfolio-window">
        <div className="portfolio-window-top"><span /><span /><span /><i>workspace preview</i></div>
        <div className="portfolio-window-body">
          <div className="portfolio-side-rail"><i /><i /><i /><i /></div>
          <div className="portfolio-content-preview">
            <div className="preview-line preview-line-long" />
            <div className="preview-line preview-line-short" />
            <div className="preview-grid">
              <div className="preview-box"><span /><i /><i /><i /></div>
              <div className="preview-box preview-box-chart"><svg viewBox="0 0 120 46"><path d="M3 38C23 34 29 18 47 26S70 31 84 15 101 19 117 5" /></svg></div>
            </div>
            <div className="preview-rows"><i /><i /><i /></div>
          </div>
        </div>
      </div>
      <span className="portfolio-orbit orbit-one" />
      <span className="portfolio-orbit orbit-two" />
    </div>
  );
}

function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const goTo = (direction: number) => {
    setActiveIndex((current) => (current + direction + testimonialSlots.length) % testimonialSlots.length);
  };

  return (
    <div className="testimonial-carousel">
      <div className="testimonial-track" aria-live="polite">
        {testimonialSlots.map((slot, index) => (
          <article
            className={`testimonial-slot${activeIndex === index ? " is-active" : ""}`}
            key={slot}
            aria-hidden={activeIndex !== index}
          >
            <span className="quote-mark" aria-hidden="true">“</span>
            <p>Client testimonial placeholder</p>
            <span className="testimonial-attribution">Client attribution placeholder</span>
          </article>
        ))}
      </div>
      <div className="carousel-controls">
        <div className="carousel-dots" aria-label="Choose a testimonial placeholder">
          {testimonialSlots.map((slot, index) => (
            <Button
              key={slot}
              variant="ghost"
              size="icon"
              className={`carousel-dot${activeIndex === index ? " is-active" : ""}`}
              aria-label={`Show testimonial placeholder ${index + 1}`}
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
        <div className="carousel-arrows">
          <Button variant="outline" size="icon" aria-label="Previous testimonial" onClick={() => goTo(-1)}>
            <ChevronLeft aria-hidden="true" />
          </Button>
          <Button variant="outline" size="icon" aria-label="Next testimonial" onClick={() => goTo(1)}>
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  const footerGroups = [
    { title: "Services", links: serviceLinks.map((label) => [label, "#services"]) },
    {
      title: "Industries",
      links: ["Manufacturing", "Healthcare", "E-commerce", "Real Estate", "Logistics"].map((label) => [label, "#industries"]),
    },
    {
      title: "Company",
      links: [["About Us", "#about"], ["Our Work", "#work"], ["Insights", "#insights"], ["How We Work", "#process"]],
    },
  ];

  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a href="#home" className="footer-brand-link" aria-label="Awelion Tech home"><BrandMark onDark /></a>
            <p>Technology That Moves<br />Business Forward.</p>
            <div className="footer-socials" aria-label="Social media">
              <a href="#" aria-label="LinkedIn"><Linkedin aria-hidden="true" /></a>
              <a href="#" aria-label="X"><X aria-hidden="true" /></a>
              <a href="#" aria-label="Instagram"><Instagram aria-hidden="true" /></a>
            </div>
          </div>
          {footerGroups.map((group) => (
            <div className="footer-link-column" key={group.title}>
              <h3>{group.title}</h3>
              {group.links.map(([label, href]) => (
                <a key={label} href={href}>{label}</a>
              ))}
            </div>
          ))}
          <div className="footer-link-column footer-contact-column" id="contact">
            <h3>Contact</h3>
            <p><span>Email</span>Contact details placeholder</p>
            <p><span>Phone</span>Contact details placeholder</p>
            <p><span>WhatsApp</span>Contact details placeholder</p>
            <p className="footer-region"><MapPin aria-hidden="true" />Serving clients in USA, UK, Australia, Canada & UAE</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Awelion Tech</span>
          <a href="#home">Back to top <ArrowDown aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}

export function AwelionHomePage() {
  return (
    <div className="awelion-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Awelion Tech",
            url: "https://aweliontech.com",
            description:
              "A technology and digital transformation partner building custom software, AI automation, ERP/CRM and cloud solutions for growing businesses worldwide.",
            areaServed: ["United States", "United Kingdom", "Australia", "Canada", "United Arab Emirates"],
          }),
        }}
      />
      <Header />

      <main>
        <section className="hero-surface" id="home">
          <img className="hero-motif" src={awelionLogo.url} alt="" aria-hidden="true" />
          <div className="hero-inner page-shell">
            <Reveal className="hero-copy">
              <p className="hero-eyebrow"><span />Your Technology Partner</p>
              <h1>We Build Technology That Moves Your Business Forward.</h1>
              <p className="hero-description">
                From custom software and AI automation to enterprise solutions, we help businesses build, automate and scale.
              </p>
              <div className="hero-actions">
                <ActionLink href="#services">Explore Our Services <ArrowRight aria-hidden="true" /></ActionLink>
                <ActionLink href="#contact" variant="heroOutline">Discuss Your Project <ArrowUpRight aria-hidden="true" /></ActionLink>
              </div>
              <a className="hero-scroll-link" href="#capabilities"><span>Explore what we do</span><ArrowDown aria-hidden="true" /></a>
            </Reveal>
            <Reveal className="hero-visual">
              <HeroDashboard />
            </Reveal>
          </div>
          <div className="hero-bottom-rule" aria-hidden="true"><span /></div>
        </section>

        <section className="capability-strip" id="capabilities" aria-label="Our capabilities">
          <div className="page-shell capability-inner">
            {capabilityItems.map(({ label, icon: Icon }) => (
              <div className="capability-item" key={label}>
                <Icon aria-hidden="true" /><span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section-pad bg-soft" id="about">
          <div className="page-shell">
            <Reveal>
              <SectionHeading
                eyebrow="About Awelion"
                title="Technology built around business goals"
                description="We design, develop and optimize digital solutions that help businesses operate smarter, scale faster and grow with confidence."
              />
            </Reveal>
            <div className="about-grid">
              {aboutCards.map(({ title, description, icon: Icon }, index) => (
                <Reveal key={title}>
                  <article className="about-card lift-card">
                    <span className="about-icon"><Icon aria-hidden="true" /></span>
                    <span className="card-index">0{index + 1}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad" id="services">
          <div className="page-shell">
            <Reveal>
              <SectionHeading
                eyebrow="What we do"
                title="Our Core Services"
                description="Practical expertise across the technologies and systems that move businesses forward."
              />
            </Reveal>
            <div className="service-grid">
              {coreServices.map((service) => <ServiceCard key={service.title} {...service} />)}
            </div>
          </div>
        </section>

        <section className="section-pad bg-soft" id="work">
          <div className="page-shell">
            <Reveal>
              <SectionHeading
                eyebrow="Selected work"
                title="Our Featured Work"
                description="A place for project stories that show the challenge, the approach and the outcome."
              />
            </Reveal>
            <div className="work-grid">
              {[1, 2, 3].map((index) => (
                <Reveal key={index}>
                  <article className="work-card lift-card">
                    <PortfolioVisual index={index} />
                    <div className="work-card-copy">
                      <span className="work-placeholder-tag">Case study placeholder</span>
                      <h3>Project title goes here</h3>
                      <dl className="work-story">
                        <div><dt>Challenge</dt><dd>Project challenge placeholder</dd></div>
                        <div><dt>Solution</dt><dd>Project solution placeholder</dd></div>
                        <div><dt>Outcome</dt><dd>Project outcome placeholder</dd></div>
                      </dl>
                      <a className="text-link" href="#work">View case study <ArrowRight aria-hidden="true" /></a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad" id="industries">
          <div className="page-shell">
            <Reveal>
              <SectionHeading
                eyebrow="Industry experience"
                title="Solutions for Your Industry"
                description="Digital solutions shaped around the way different sectors operate."
                centered
              />
            </Reveal>
            <div className="industry-grid">
              {industries.map(({ title, icon: Icon }) => (
                <Reveal key={title}>
                  <article className="industry-tile lift-card">
                    <span><Icon aria-hidden="true" /></span>
                    <h3>{title}</h3>
                    <ArrowUpRight aria-hidden="true" className="industry-arrow" />
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad why-section">
          <div className="page-shell">
            <Reveal>
              <SectionHeading
                eyebrow="Why Awelion"
                title="Why Businesses Choose Awelion"
                description="Good technology starts with listening, thoughtful decisions and a partnership built for the long term."
              />
            </Reveal>
            <div className="reasons-grid">
              {reasons.map(({ title, description, icon: Icon }, index) => (
                <Reveal key={title}>
                  <article className="reason-block">
                    <span className="reason-icon"><Icon aria-hidden="true" /></span>
                    <span className="reason-number">0{index + 1}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad technology-section">
          <div className="page-shell technology-layout">
            <Reveal>
              <div className="technology-intro">
                <p className="eyebrow">Technology & platforms</p>
                <h2>Technologies We Work With</h2>
                <p>Choosing the right tools for the needs of your business, today and as it grows.</p>
              </div>
            </Reveal>
            <Reveal className="technology-list-wrap">
              <div className="technology-list">
                {technologies.map((technology, index) => (
                  <span className="technology-chip" key={technology}>
                    {index % 4 === 0 ? <Code2 aria-hidden="true" /> : null}
                    {index % 4 === 1 ? <Database aria-hidden="true" /> : null}
                    {index % 4 === 2 ? <Cloud aria-hidden="true" /> : null}
                    {index % 4 === 3 ? <Layers3 aria-hidden="true" /> : null}
                    {technology}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-pad bg-soft" id="process">
          <div className="page-shell">
            <Reveal>
              <SectionHeading
                eyebrow="The process"
                title="How We Work"
                description="A clear path from the first conversation to ongoing improvement."
              />
            </Reveal>
            <ol className="process-timeline">
              {workSteps.map(({ title, description }, index) => (
                <Reveal key={title}>
                  <li className="process-step">
                    <span className="process-number">0{index + 1}</span>
                    <div><h3>{title}</h3><p>{description}</p></div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="section-pad testimonials-section" id="testimonials">
          <div className="page-shell testimonial-layout">
            <Reveal>
              <SectionHeading
                eyebrow="Client voices"
                title="What Our Clients Say"
                description="Client stories will appear here as they are approved for sharing."
              />
            </Reveal>
            <Reveal><TestimonialCarousel /></Reveal>
          </div>
        </section>

        <section className="section-pad bg-soft" id="insights">
          <div className="page-shell">
            <Reveal>
              <div className="insights-heading-row">
                <SectionHeading
                  eyebrow="Ideas & perspective"
                  title="Insights"
                  description="Thoughts on technology, business systems and digital growth."
                />
                <a className="text-link insights-all-link" href="#insights">Explore insights <ArrowRight aria-hidden="true" /></a>
              </div>
            </Reveal>
            <div className="insights-grid">
              {insights.map(({ category, title }, index) => (
                <Reveal key={title}>
                  <article className="insight-card lift-card">
                    <div className={`insight-visual insight-visual-${index + 1}`} aria-hidden="true">
                      <span className="insight-orbit" />
                      <span className="insight-visual-icon">{index === 0 ? <Bot /> : index === 1 ? <Blocks /> : <Code2 />}</span>
                      <span className="insight-visual-line line-one" />
                      <span className="insight-visual-line line-two" />
                    </div>
                    <div className="insight-card-copy">
                      <span className="insight-category">{category}</span>
                      <h3>{title}</h3>
                      <a className="text-link" href="#insights">Read more <ArrowRight aria-hidden="true" /></a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta section-pad">
          <div className="page-shell final-cta-inner">
            <Reveal>
              <div className="final-cta-copy">
                <p className="hero-eyebrow"><span />Start a conversation</p>
                <h2>Have a Project in Mind?</h2>
                <p>Let's discuss how technology can help your business move forward.</p>
              </div>
            </Reveal>
            <Reveal className="final-cta-actions">
              <ActionLink href="#contact">Request a Quote <ArrowUpRight aria-hidden="true" /></ActionLink>
              <ActionLink href="#contact" variant="heroOutline">Book a Consultation <ArrowRight aria-hidden="true" /></ActionLink>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
      <ActionLink href="#contact" className="floating-contact">
        <MessageCircle aria-hidden="true" /> <span>Talk to us</span>
      </ActionLink>
    </div>
  );
}