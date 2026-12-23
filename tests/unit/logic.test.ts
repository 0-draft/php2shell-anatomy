import { describe, it, expect } from 'vitest';
import { BRANCHES, checkVersion } from '../../src/logic';
import { content } from '../../src/i18n';

describe('checkVersion', () => {
  it.each(BRANCHES.filter((b) => b.firstFix !== null))('draws both lines on $id', (b) => {
    const first = b.firstFix as number;
    const state = (patch: number) => checkVersion(`${b.id}.${patch}`).state;
    expect(state(0)).toBe('affected');
    expect(state(first - 1)).toBe('affected');
    expect(state(first)).toBe(b.id === '8.2' ? 'partial82' : 'partial');
    expect(state(b.fullFix)).toBe('fixed');
    expect(state(b.fullFix + 5)).toBe('fixed');
  });

  it('treats 8.6.0 as fixed but not its pre-releases', () => {
    expect(checkVersion('8.6.0').state).toBe('fixed');
    expect(checkVersion('8.6.0RC2').state).toBe('prerelease');
    expect(checkVersion('8.6.0-dev').state).toBe('prerelease');
  });

  it('flags every end-of-life branch, with or without a patch number', () => {
    for (const v of ['8.1.33', '8.1', '8.0.30', '7.4.33', '5.6.40'])
      expect(checkVersion(v).state).toBe('eol');
    expect(checkVersion('8.1.33').row).toBe('8.1');
    expect(checkVersion('7.4').row).toBe('8.0, 7.x, 5.x');
  });

  it('never calls a vendor package affected or fixed from an old number', () => {
    expect(checkVersion('8.3.6-0ubuntu0.24.04.14').state).toBe('vendor');
    expect(checkVersion('7.4.3-4ubuntu2.29+esm6').state).toBe('vendor');
    expect(checkVersion('8.4.27-r0').state).toBe('vendor');
    expect(checkVersion('8.4.28-1~deb13u1').state).toBe('fixed');
  });

  it('reads a full line of php -v', () => {
    const r = checkVersion('PHP 8.3.6 (cli) (built: Mar 19 2026 10:08:38) (NTS)');
    expect(r).toEqual({ state: 'affected', version: '8.3.6', row: '8.3', target: '8.3.37' });
  });

  it('asks for the patch number when only a supported branch is given', () => {
    expect(checkVersion('8.3').state).toBe('needsPatch');
  });

  it('makes no claim about branches newer than the page', () => {
    expect(checkVersion('8.7.1').state).toBe('newer');
    expect(checkVersion('9.0.0').state).toBe('newer');
  });

  it('rejects text without a version', () => {
    for (const v of ['', 'php', '8', '10.0.0.1']) expect(checkVersion(v).state).toBe('unreadable');
  });
});

describe('EN / JA parity', () => {
  const shape = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(shape);
    if (v && typeof v === 'object')
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]));
    return typeof v;
  };
  it('has the same structure in both languages', () => {
    expect(shape(content.ja)).toEqual(shape(content.en));
  });
  it('states the same versions, dates and CVE numbers in both languages', () => {
    const facts = (o: unknown) =>
      [
        ...new Set(JSON.stringify(o).match(/CVE-\d+-\d+|\d{4}-\d{2}-\d{2}|\b\d\.\d+\.\d+\b/g)),
      ].sort();
    // The quoted post is verbatim in Japanese, so it writes its date in words.
    const strip = (c: (typeof content)['en']) => ({ ...c, post: '' });
    expect(facts(strip(content.ja))).toEqual(facts(strip(content.en)));
  });
});
