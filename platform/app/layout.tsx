import type { Metadata, Viewport } from 'next';
import './globals.css';
import PwaRegister from './pwa-register';

export const metadata: Metadata = {
  title: 'FARMCAST EA | Regional Agriculture Intelligence',
  description: 'Climate intelligence and farmer-centred agricultural decision support for East Africa.',
  applicationName: 'FARMCAST EA',
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#123c32',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><PwaRegister />{children}</body>
    </html>
  );
}
