import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';

const require = createRequire(resolve(process.cwd(), 'package.json'));
const focusRingStyles = readFileSync(resolve(__dirname, '../../focus-ring.css'), 'utf8');
const tokenStyles = readFileSync(
  require.resolve('@workday/canvas-tokens-web/css/base/_variables.css'),
  'utf8'
);

function getTokenValue(name: string) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const value = new RegExp(`${escapedName}:\\s*([^;]+);`).exec(tokenStyles)?.[1];

  if (!value) {
    throw new Error(`Could not find ${name} in the Canvas token stylesheet.`);
  }

  return value.trim().replace(/\s*\/\s*1$/, '');
}

describe('headless focus ring stylesheet', () => {
  it('should use the current focus token value as the outer fallback', () => {
    const fallback = /var\(--wdt-focus-ring-outer,\s*(oklch\([^)]*\))\)/.exec(focusRingStyles)?.[1];

    expect(fallback).toBe(getTokenValue('--cnvs-base-palette-blue-500'));
  });

  it('should keep the halo fallback independent of Canvas token names', () => {
    expect(focusRingStyles).toContain('--wdt-focus-ring-inner, white');
    expect(focusRingStyles).not.toContain('--cnvs-');
  });
});
