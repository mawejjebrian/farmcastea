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
    <header className="workspace-topbar">
      <Link className="workspace-logo" href="/app">FARMCAST <span>EA</span><small>CLIMATE INTELLIGENCE</small></Link>
      <div className="workspace-topbar-actions">
        <Link href="/app/farms">My Farms</Link><Link href="/app/account">Account</Link>
        <ThemeToggle />
        <form action={signOut}><button type="submit">Sign out</button></form>
      </div>
    </header>
    <main className="workspace-main">{children}</main>
    <WorkspaceNav />
  </div>;
}
