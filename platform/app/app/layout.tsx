import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { signOut } from '@/app/auth/actions';
import WorkspaceNav from './workspace-nav';
import ThemeToggle from './theme-toggle';

export default async function WorkspaceLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  return <div className="workspace">
    <aside className="workspace-rail" aria-label="Farmer workspace">
      <Link className="workspace-logo" href="/app" aria-label="FARMCAST EA field console home">
        <span className="workspace-logo-mark">F</span>
        <span className="workspace-logo-type">FARMCAST <b>EA</b><small>FIELD CONSOLE</small></span>
      </Link>
      <div className="workspace-rail-caption">YOUR WORKSPACE</div>
      <WorkspaceNav />
      <div className="workspace-rail-tools">
        <span className="workspace-rail-caption">ACCOUNT</span>
        <Link href="/app/farms" className="rail-tool-link"><span aria-hidden="true">⌂</span> My farms</Link>
        <Link href="/app/account" className="rail-tool-link"><span aria-hidden="true">◎</span> Account settings</Link>
      </div>
      <div className="workspace-rail-footer">
        <div className="rail-user-mark" aria-hidden="true">{(user.email?.[0] || 'F').toUpperCase()}</div>
        <div className="rail-user-copy"><strong>Signed in</strong><small>{user.email || 'FARMCAST EA user'}</small></div>
        <form action={signOut}><button type="submit" aria-label="Sign out">↗</button></form>
      </div>
    </aside>
    <div className="workspace-stage">
      <header className="workspace-topbar">
        <div className="workspace-topbar-copy">
          <span className="topbar-overline">FARMCAST EA <i> / </i> FARMER SPACE</span>
          <strong>Field intelligence, made practical.</strong>
        </div>
        <div className="workspace-topbar-actions">
          <span className="topbar-region"><i /> REGIONAL PLATFORM</span>
          <ThemeToggle />
        </div>
      </header>
      <main className="workspace-main">{children}</main>
      <div className="workspace-mobile-brand"><span>F</span><strong>FARMCAST <b>EA</b></strong><small>FIELD CONSOLE</small></div>
    </div>
  </div>;
}
