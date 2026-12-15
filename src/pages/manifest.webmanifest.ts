import type { APIRoute } from 'astro';
import { withBase } from '../utils/site';
import { settings } from '../utils/data';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://lasthope2007.github.io');
  const icon = (size: number, purpose?: string) => ({
    src: new URL(withBase(`/icons/android-chrome-${size}x${size}.png`), origin).toString(),
    sizes: `${size}x${size}`,
    type: 'image/png',
    ...(purpose ? { purpose } : {}),
  });

  const manifest = {
    name: settings.siteName,
    short_name: 'AZ',
    description: settings.role.en,
    start_url: withBase('/'),
    scope: withBase('/'),
    display: 'standalone',
    background_color: '#0a0a0d',
    theme_color: '#0a0a0d',
    lang: 'fa',
    dir: 'auto',
    icons: [icon(192), icon(512), icon(512, 'maskable')],
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
};
