import { describe, expect, test } from 'bun:test';

const headers = await Bun.file(new URL('../public/_headers', import.meta.url)).text();
const policy = headers.match(/^\s*Content-Security-Policy: (.+)$/m)?.[1] ?? '';
const directives = new Map(
  policy.split(';').map((directive) => {
    const [name, ...sources] = directive.trim().split(/\s+/);
    return [name, sources];
  })
);

describe('Analytics content security policy', () => {
  test('allows scripts from the two analytics providers over HTTPS', () => {
    expect(directives.get('script-src')).toEqual([
      "'self'",
      "'unsafe-inline'",
      'https://www.googletagmanager.com',
      'https://static.cloudflareinsights.com',
    ]);
    expect(directives.has('script-src-elem')).toBe(false);
  });

  test('allows same-origin Cloudflare RUM and preserves Google Analytics destinations', () => {
    expect(directives.get('connect-src')).toEqual([
      "'self'",
      'https://*.google-analytics.com',
      'https://*.analytics.google.com',
      'https://www.googletagmanager.com',
    ]);
  });
});
