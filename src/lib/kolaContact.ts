import { hostOf, type SiteResult } from './auditTypes';

// Contact details from kolacommunications.com
export const WHATSAPP_NUMBER = '918928984774'; // +91-8928984774
export const PHONE_DISPLAY = '+91-8928984774';
export const EMAIL = 'business@kolacommunications.com';
export const WEBSITE = 'https://kolacommunications.com';

export function whatsappLink(site: SiteResult) {
  const failing = site.categories.flatMap((c) => c.items).filter((i) => !i.pass);
  const lines = [
    `Hi Kola Communications, I checked ${hostOf(site.url)} on "Does ChatGPT know your business?" and scored ${site.score}/100.`,
    failing.length ? `Gaps: ${failing.slice(0, 6).map((i) => i.label).join('; ')}.` : '',
    'Please fix this for me.',
  ].filter(Boolean);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}
