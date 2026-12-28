'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  { href: '/app', label: 'Home', icon: '⌂' },
  { href: '/app/weather', label: 'Weather', icon: '◉' },
  { href: '/app/farms', label: 'My Farms', icon: '🌱' },
  { href: '/app/journey', label: 'Crop Journey', icon: '◒' },
  { href: '/app/calendar', label: 'Calendar', icon: '▦' },
  { href: '/app/assistant', label: 'AI Assistant', icon: '✦' },
  { href: '/app/account', label: 'Account', icon: '◎' },
];

export default function WorkspaceNav() {
  const pathname = usePathname();
  return (
    <nav className="workspace-nav" aria-label="Farmer workspace">
      {items.map((item) => {
        const active = item.href === '/app' ? pathname === '/app' : pathname.startsWith(item.href);
        return (
          <Link key={item.href} href={item.href} className={active ? 'sidebar-link active' : 'sidebar-link'} aria-current={active ? 'page' : undefined} title={item.label}>
            <span className="nav-icon" aria-hidden="true">{item.icon}</span>
            <small>{item.label}</small>
          </Link>
        );
      })}
    </nav>
  );
}
