import type { MetadataRoute } from 'next';
import { APP_NAME, APP_DESCRIPTION } from '@/lib/config/config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${APP_NAME} Nursing Exam Preparation`,
    short_name: APP_NAME,
    description: APP_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#f6f3ff',
    theme_color: '#2e1065',
    icons: [
      {
        src: '/logo/nurseford-icon.svg?v=nf3',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/logo/logo.png?v=nf3',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/logo/logo.png?v=nf3',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon.png?v=nf3',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
