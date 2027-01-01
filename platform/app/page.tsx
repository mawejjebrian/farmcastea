import PwaRegister from './pwa-register';
import './public-home.css';

const appUrl = 'https://app.farmcastea.com';
const features = [
  { label: 'My Farm', detail: 'Farm records and crop details', href: '/app/farms', icon: 'farm' },
  { label: 'Crop Journey', detail: 'Growth stages and crop planning', href: '/app/journey', icon: 'sprout' },
  { label: 'Weather', detail: 'Local forecasts for your farm', href: '/app/weather', icon: 'weather' },
  { label: 'Ask', detail: 'AI-powered farming guidance', href: '/app/assistant', icon: 'ask' },
  { label: 'Report', detail: 'Record field observations', href: '/app/observations', icon: 'report' },
  { label: 'Calendar', detail: 'Plan and track farm activities', href: '/app/calendar', icon: 'calendar' },
];

function Glyph({ name }: { name: string }) {
  const props = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const };
  switch (name) {
    case 'farm': return <svg {...props}><path d="M3 20h18M5 20V9l7-5 7 5v11M9 20v-6h6v6M9 10h.01M15 10h.01"/></svg>;
    case 'sprout': return <svg {...props}><path d="M12 21v-9"/><path d="M12 13C6 13 4 9 4 5c5 0 8 2 8 8Z"/><path d="M12 16c0-5 3-8 8-8 0 5-2 8-8 8Z"/><path d="M5 21h14"/></svg>;
    case 'weather': return <svg {...props}><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/><path d="M7 17.5h10a3 3 0 0 0 .2-6 5.2 5.2 0 0 0-9.9-1.1A3.6 3.6 0 0 0 7 17.5Z"/></svg>;
    case 'ask': return <svg {...props}><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z"/></svg>;
    case 'report': return <svg {...props}><path d="M7 3h8l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M15 3v5h5M9 13h6m-6 4h6"/></svg>;
    case 'calendar': return <svg {...props}><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M7 3v4m10-4v4M3 10h18"/><path d="m8 15 2 2 5-5"/></svg>;
    default: return null;
  }
}

function Brand() {
  return <a className="public-brand" href="/" aria-label="FARMCAST EA home">
    <span className="public-brand-mark">F</span>
    <span className="public-brand-copy"><strong>FARMCAST EA</strong><small>FIELD INTELLIGENCE</small></span>
  </a>;
}

export default function HomePage() {
  return <main className="public-home">
    <header className="public-header">
      <Brand />
      <nav className="public-actions" aria-label="Account">
        <a className="public-action" href={`${appUrl}/login`}>Sign in</a>
        <a className="public-action primary" href={`${appUrl}/login`}>Create account <span aria-hidden="true">↗</span></a>
      </nav>
    </header>

    <div className="public-main">
      <section className="public-hero">
        <div className="public-hero-copy">
          <span className="public-kicker"><i /> CLIMATE INTELLIGENCE FOR EAST AFRICAN AGRICULTURE</span>
          <h1>Know your farm.<br/><em>Grow with confidence.</em></h1>
          <p>Weather, crop guidance and farm records — connected in one simple workspace for East African farmers.</p>
          <div className="public-hero-buttons">
            <a className="public-action primary" href={`${appUrl}/login`}>Open FARMCAST EA <span aria-hidden="true">↗</span></a>
            <PwaRegister />
          </div>
          <div className="public-hero-note">FARMCAST EA · FIELD INTELLIGENCE</div>
        </div>
        <aside className="public-console" aria-label="FARMCAST EA platform">
          <div className="public-console-top"><span>FARMCAST EA / FIELD SYSTEMS</span><span>● EAST AFRICA</span></div>
          <div className="public-console-core">
            <span className="public-console-orb"><Glyph name="sprout"/></span>
            <span><strong>Farm intelligence</strong><small>Climate-aware farming tools</small></span>
          </div>
          <div className="public-console-stats">
            <div><b>01</b><span>YOUR FARM</span></div>
            <div><b>02</b><span>YOUR CROPS</span></div>
            <div><b>03</b><span>YOUR DECISIONS</span></div>
          </div>
        </aside>
      </section>

      <section className="public-feature-section" aria-labelledby="public-features-title">
        <div className="public-section-heading">
          <div><span className="public-kicker"><i/> YOUR FARM TOOLS</span><h2 id="public-features-title">Everything in one workspace.</h2></div>
          <p>Choose a feature to continue in the FARMCAST EA app. Sign in to access your own farm information.</p>
        </div>
        <div className="public-feature-grid">
          {features.map((feature) => <a className="public-feature" href={`${appUrl}${feature.href}`} key={feature.key ?? feature.label}>
            <span className="public-feature-icon"><Glyph name={feature.icon}/></span>
            <span><strong>{feature.label}</strong><small>{feature.detail}</small></span>
            <span className="public-feature-arrow" aria-hidden="true">↗</span>
          </a>)}
        </div>
      </section>

      <footer className="public-bottom">
        <Brand />
        <span>Climate intelligence for East African agriculture.</span>
        <nav className="public-bottom-links" aria-label="More">
          <a href="/regional/">Regional tools</a>
          <a href={`${appUrl}/login`}>Sign in</a>
          <a href={`${appUrl}/login`}>Create account</a>
        </nav>
      </footer>
    </div>
  </main>;
}
