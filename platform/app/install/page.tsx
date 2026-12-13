import Link from 'next/link';

export default function InstallPage() {
  return (
    <main className="install-page">
      <div className="install-card">
        <div className="install-symbol">🌱</div>
        <p className="eyebrow dark">FARMCAST EA · MOBILE</p>
        <h1>Take FARMCAST EA with you.</h1>
        <p className="install-lede">Install the web app on your phone for an app-style experience. Your account and farm information remain protected behind sign-in.</p>
        <section>
          <h2>Android · Chrome</h2>
          <ol><li>Open this website in Chrome.</li><li>Tap the browser menu (⋮).</li><li>Choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li><li>Confirm. FARMCAST EA will appear on your home screen.</li></ol>
        </section>
        <section>
          <h2>iPhone · Safari</h2>
          <ol><li>Open this website in Safari.</li><li>Tap the Share icon.</li><li>Choose <strong>Add to Home Screen</strong>.</li><li>Tap Add.</li></ol>
        </section>
        <p className="install-note">Installation options depend on your browser and device. This is an installable web app, not an APK from the Play Store.</p>
        <Link className="button button-primary" href="/login">Open FARMCAST EA workspace →</Link>
        <Link className="install-back" href="/">Back to FARMCAST EA</Link>
      </div>
    </main>
  );
}
