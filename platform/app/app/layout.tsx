import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { signOut } from '@/app/auth/actions';
import WorkspaceNav from './workspace-nav';

export default async function WorkspaceLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  return (
    <div className="workspace">
      <aside className="workspace-sidebar">
        <a className="workspace-logo" href="/">FARMCAST <span>EA</span></a>
        <span className="sidebar-label">FARMER TOOLS</span>
        <WorkspaceNav />
        <div className="sidebar-bottom">
          <span className="sidebar-label">SIGNED IN</span>
          <span className="sidebar-email">{user.email}</span>
          <form action={signOut}><button className="signout-button" type="submit">Sign out</button></form>
        </div>
      </aside>
      <main className="workspace-main">
        <header className="workspace-topbar">
          <div className="workspace-topbar-copy">
            <strong>FARMCAST EA · AGRICULTURAL INTELLIGENCE</strong>
            <small>Your farm command centre</small>
          </div>
          <div className="workspace-topbar-account">
            <span>{user.email}</span>
            <form action={signOut}><button type="submit">Sign out</button></form>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
