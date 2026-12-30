import './field-console.css';
import './command-centre.css';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { signOut } from '@/app/auth/actions';
import WorkspaceNav from './workspace-nav';
import ThemeToggle from './theme-toggle';
import { WorkspaceLanguageProvider } from './workspace-language';
import WorkspaceLanguageSwitcher from './workspace-language-switcher';

function RailIcon({ type }: { type: 'farms' | 'account' }) {
  return type === 'farms'
    ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18M5 20V9l7-5 7 5v11M9 20v-6h6v6M9 10h.01M15 10h.01" /></svg>
    : <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.6-3.2 3.1-5 7-5s6.4 1.8 7 5"/></svg>;
}

export default async function WorkspaceLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  return <WorkspaceLanguageProvider><div className="workspace">
    <aside className="workspace-rail" aria-label="Farmer workspace">
      <Link className="workspace-logo" href="/app" aria-label="FARMCAST EA home" title="FARMCAST EA">
        <span className="workspace-logo-mark">F</span>
        <span className="workspace-logo-type">FARMCAST <b>EA</b><small>FIELD INTELLIGENCE</small></span>
      </Link>
      <div className="workspace-rail-caption">NAVIGATE</div>
      <WorkspaceNav />
      <div className="workspace-rail-tools">
        <span className="workspace-rail-caption">PERSONAL</span>
        <Link href="/app/farms" className="rail-tool-link" aria-label="My farms" title="My farms"><span><RailIcon type="farms" /></span><small>My farms</small></Link>
        <Link href="/app/account" className="rail-tool-link" aria-label="Account settings" title="Account settings"><span><RailIcon type="account" /></span><small>Account</small></Link>
      </div>
      <div className="workspace-rail-footer">
        <div className="rail-user-mark" aria-hidden="true">{(user.email?.[0] || 'F').toUpperCase()}</div>
        <div className="rail-user-copy"><strong>Signed in</strong><small>{user.email || 'FARMCAST EA user'}</small></div>
        <form action={signOut}><button type="submit" aria-label="Sign out" title="Sign out">↗</button></form>
      </div>
    </aside>
    <div className="workspace-stage">
      <header className="workspace-topbar">
        <div className="workspace-topbar-copy">
          <span className="topbar-overline">FARMCAST EA <i> / </i> FIELD SYSTEMS</span>
          <strong>Climate intelligence for your farm.</strong>
        </div>
        <div className="workspace-topbar-actions">
          <WorkspaceLanguageSwitcher />
          <span className="topbar-region"><i /> EAST AFRICA NETWORK</span>
          <ThemeToggle />
        </div>
      </header>
      <main className="workspace-main">{children}</main>
    </div>
  </div></WorkspaceLanguageProvider>;
}
