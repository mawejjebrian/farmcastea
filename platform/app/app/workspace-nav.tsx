'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  { href: '/app', label: 'Overview', icon: '⌂' },
  { href: '/app/weather', label: 'Weather', icon: '◉' },
  { href: '/app/journey', label: 'Crop journey', icon: '◒' },
  { href: '/app/calendar', label: 'Farm calendar', icon: '▦' },
  { href: '/app/assistant', label: 'AI assistant', icon: '✧' },
];

export default function WorkspaceNav() {
  const pathname = usePathname();
  return <nav className="workspace-primary-nav" aria-label="Main farmer navigation">
    {items.map((item, index) => {
      const active = item.href === '/app' ? pathname === '/app' : pathname.startsWith(item.href);
      return <Link key={item.href} href={item.href} className={active ? 'workspace-nav-link active' : 'workspace-nav-link'} aria-current={active ? 'page' : undefined}>
        <span className="workspace-nav-index">{String(index + 1).padStart(2, '0')}</span>
        <span className="workspace-nav-icon" aria-hidden="true">{item.icon}</span>
        <span className="workspace-nav-label">{item.label}</span>
        <span className="workspace-nav-arrow" aria-hidden="true">↗</span>
      </Link>;
    })}
  </nav>;
}
