import PwaRegister from './pwa-register';

const modules = [
  { number: '01', title: 'Farmer workspace', text: 'Manage farms, crops and field observations in one personal workspace.', status: 'Available · Uganda', icon: '🌱' },
  { number: '02', title: 'Climate intelligence', text: 'Explore location-based weather information, agricultural risks and advisories.', status: 'Available via existing tools', icon: '🌦️' },
  { number: '03', title: 'Extension network', text: 'Give authorised extension officers tools to support farmers and review field reports.', status: 'Next build phase', icon: '🧑🏽‍🌾' },
  { number: '04', title: 'Regional administration', text: 'Manage country settings, user roles, verified advisories and platform oversight.', status: 'Next build phase', icon: '🌍' },
];

export default function HomePage() {
  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="FARMCAST EA home">
          <span className="brand-mark">F</span>
          <span><strong>FARMCAST EA</strong><small>CLIMATE INTELLIGENCE</small></span>
        </a>
        <nav className="top-links" aria-label="Main navigation">
          <a href="#platform">Platform</a>
          <a href="#approach">Our approach</a>
          <a className="nav-cta" href="/login">Sign in to workspace <span>↗</span></a>
        </nav>
      </header>

      <section className="hero" id="platform">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> REGIONAL AGRICULTURE PLATFORM</div>
          <h1>Better climate decisions.<br /><em>Stronger farming communities.</em></h1>
          <p className="hero-lede">Climate intelligence for East African agriculture — connecting farmers, local knowledge and trusted information to support better decisions in the field.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="/login">Farmer sign in / register <span>→</span></a>
            <a className="button button-secondary" href="https://farmcastea.com/regional/">Explore existing tools</a>
            <PwaRegister />
          </div>
          <div className="hero-note"><span className="note-icon">✓</span> Built for mobile access and regional growth</div>
        </div>
        <div className="hero-panel" aria-label="Regional platform overview">
          <div className="panel-top"><span>REGIONAL COVERAGE</span><span className="live-indicator">●&nbsp; UGANDA WORKSPACE LIVE</span></div>
          <div className="region-count"><strong>12</strong><span>countries in regional rollout</span></div>
          <div className="country-track"><span className="country-active" /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
          <div className="panel-divider" />
          <div className="panel-facts">
            <div><span className="fact-dot active" /><span><strong>Uganda</strong><small>First enabled country</small></span><b>Enabled</b></div>
            <div><span className="fact-dot" /><span><strong>Regional expansion</strong><small>Additional countries</small></span><b>Prepared</b></div>
          </div>
          <p className="panel-footnote">Uganda is live. Services in other countries will be enabled after local verification.</p>
        </div>
      </section>

      <section className="trust-strip" aria-label="Platform principles">
        <div><span>01</span><strong>Farmer-centred</strong></div>
        <div><span>02</span><strong>Location-aware</strong></div>
        <div><span>03</span><strong>Evidence-led</strong></div>
        <div><span>04</span><strong>Regionally scalable</strong></div>
      </section>

      <section className="modules-section">
        <div className="section-heading">
          <div><div className="eyebrow dark">THE PLATFORM</div><h2>One connected ecosystem.</h2></div>
          <p>Four connected workspaces, designed around the people and information that strengthen agricultural decisions.</p>
        </div>
        <div className="module-grid">
          {modules.map((module) => (
            <article className="module-card" key={module.number}>
              <div className="module-top"><span>{module.number}</span><span className="module-icon">{module.icon}</span></div>
              <h3>{module.title}</h3>
              <p>{module.text}</p>
              <div className="module-status"><i />{module.status}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="approach" id="approach">
        <div className="approach-copy">
          <div className="eyebrow">HOW WE ARE BUILDING</div>
          <h2>Start with what works.<br /><em>Grow with confidence.</em></h2>
          <p>The Uganda farmer workspace is live with farm registration, crop records and field observations. Existing weather and AI services remain accessible while extension and administration workspaces are developed and validated.</p>
        </div>
        <div className="approach-steps">
          <div><b>01</b><span><strong>Protect the foundation</strong><small>Preserve current services, data and sign-in.</small></span></div>
          <div><b>02</b><span><strong>Build the workspaces</strong><small>Deliver farmer, extension and admin tools.</small></span></div>
          <div><b>03</b><span><strong>Verify before launch</strong><small>Test access, security, mobile use and data quality.</small></span></div>
        </div>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="/"><span className="brand-mark">F</span><span><strong>FARMCAST EA</strong><small>CLIMATE INTELLIGENCE</small></span></a>
        <span>Climate intelligence for East African agriculture.</span>
        <span>Uganda farmer workspace · 2026</span>
      </footer>
    </main>
  );
}
