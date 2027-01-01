'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useWorkspaceLanguage } from './workspace-language';

const items = [
  { href: '/app', label: 'Overview', icon: 'grid' },
  { href: '/app/weather', label: 'Weather', icon: 'weather' },
  { href: '/app/journey', label: 'Crop journey', icon: 'journey' },
  { href: '/app/calendar', label: 'Farm calendar', icon: 'calendar' },
  { href: '/app/assistant', label: 'AI assistant', icon: 'spark' },
];

function Glyph({ name }: { name: string }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const };
  switch (name) {
    case 'grid': return <svg {...common}><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>;
    case 'weather': return <svg {...common}><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/><path d="M7 17.5h10a3 3 0 0 0 .2-6 5.2 5.2 0 0 0-9.9-1.1A3.6 3.6 0 0 0 7 17.5Z"/></svg>;
    case 'journey': return <span aria-hidden="true" style={{ fontSize: 22, lineHeight: 1 }}>⏳</span>;
    case 'sprout': return <svg {...common}><path d="M12 21v-9"/><path d="M12 13C6 13 4 9 4 5c5 0 8 2 8 8Z"/><path d="M12 16c0-5 3-8 8-8 0 5-2 8-8 8Z"/><path d="M5 21h14"/></svg>;
    case 'calendar': return <svg {...common}><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M7 3v4m10-4v4M3 10h18"/><path d="m8 15 2 2 5-5"/></svg>;
    case 'spark': return <svg {...common}><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z"/></svg>;
  }
  return null;
}

export default function WorkspaceNav() {
  const pathname = usePathname();
  const { t } = useWorkspaceLanguage();
  return <nav className="workspace-primary-nav" aria-label={t('navigate')}>
    {items.map((item) => {
      const active = item.href === '/app' ? pathname === '/app' : pathname.startsWith(item.href);
      return <Link key={item.href} href={item.href} className={active ? 'workspace-nav-link active' : 'workspace-nav-link'} aria-label={item.label} title={item.label} aria-current={active ? 'page' : undefined}>
        <span className="workspace-nav-icon"><Glyph name={item.icon} /></span>
        <span className="workspace-nav-label">{item.label}</span>
      </Link>;
    })}
  </nav>;
}
