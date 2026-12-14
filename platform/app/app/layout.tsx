import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { signOut } from '@/app/auth/actions';

export default async function WorkspaceLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  return <div className="workspace">
    <aside className="workspace-sidebar">
      <a className="workspace-logo" href="/">FARMCAST <span>EA</span></a>
      <span className="sidebar-label">WORKSPACE</span>
      <a className="sidebar-link" href="/app">Overview</a>
      <a className="sidebar-link" href="/app/assistant">AI farm assistant ✳</a>
      <a className="sidebar-link" href="/app/farms">My farms</a>
      <a className="sidebar-link" href="/app/observations">Field observations</a>
      <a className="sidebar-link" href="https://farmcastea.com/regional/#weather">Weather & guidance ↗</a>
      <a className="sidebar-link" href="/install">Install FARMCAST EA ↓</a>
      <div className="sidebar-bottom"><span className="sidebar-label">SIGNED IN</span><span className="sidebar-email">{user.email}</span><form action={signOut}><button className="signout-button">Sign out</button></form></div>
    </aside>
    <main className="workspace-main">
      <header className="workspace-topbar">
        <div className="workspace-topbar-copy"><strong>FARMCAST EA · FARM INTELLIGENCE</strong><small>Regional platform · Uganda workspace</small></div>
        <div className="workspace-topbar-account"><span>{user.email}</span><form action={signOut}><button type="submit">Sign out</button></form></div>
      </header>
      {children}
    </main>
  </div>;
}
