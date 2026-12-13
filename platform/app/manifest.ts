import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'FARMCAST EA — Climate Intelligence',
    short_name: 'FARMCAST EA',
    description: 'Climate intelligence and farmer-centred agricultural decision support for East Africa.',
    start_url: '/app',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#f3f6f0',
    theme_color: '#123c32',
    categories: ['agriculture', 'weather', 'education', 'productivity'],
    icons: [
      { src: '/icons/farmcast.svg', sizes: '192x192 512x512', type: 'image/svg+xml', purpose: 'any maskable' }
    ]
  };
}
