'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  { href: '/app', label: 'Home', icon: '⌂' },
  { href: '/app/weather', label: 'Weather', icon: '◉' },
  { href: '/app/journey', label: 'Crops', icon: '◒' },
  { href: '/app/calendar', label: 'Calendar', icon: '▦' },
  { href: '/app/assistant', label: 'Assistant', icon: '✦' },
];

export default function WorkspaceNav() {
  const pathname = usePathname();
  return <nav className="workspace-bottom-nav" aria-label="Main farmer navigation">
    {items.map((item) => {
      const active = item.href === '/app' ? pathname === '/app' : pathname.startsWith(item.href);
      return <Link key={item.href} href={item.href} className={active ? 'bottom-nav-link active' : 'bottom-nav-link'} aria-current={active ? 'page' : undefined}>
        <span aria-hidden="true">{item.icon}</span><small>{item.label}</small>
      </Link>;
    })}
  </nav>;
}
