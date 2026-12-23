// Pure, framework-free logic shared by the page and the unit tests.

export interface Branch {
  id: string;
  /** Patch number of the 2026-10-21 release that fixed the original two CVEs. */
  firstFix: number | null;
  /** Patch number of the 2026-11-19 release that also carries the follow-up fixes. */
  fullFix: number;
}

/** Single source for both the fixed-version table and the version check. */
export const BRANCHES: Branch[] = [
  { id: '8.6', firstFix: null, fullFix: 0 },
  { id: '8.5', firstFix: 12, fullFix: 13 },
  { id: '8.4', firstFix: 27, fullFix: 28 },
  { id: '8.3', firstFix: 36, fullFix: 37 },
  { id: '8.2', firstFix: 35, fullFix: 36 },
];

/** Branches that were already end-of-life and got no official release. */
export const EOL_BRANCHES = ['8.1', '8.0, 7.x, 5.x'];

export type CheckState =
  | 'fixed'
  | 'partial'
  | 'partial82'
  | 'affected'
  | 'eol'
  | 'vendor'
  | 'needsPatch'
  | 'prerelease'
  | 'newer'
  | 'unreadable';

export interface CheckResult {
  state: CheckState;
  /** The version as understood, e.g. `8.3.6`; empty when unreadable. */
  version: string;
  /** The table row to point at, or null when no row applies. */
  row: string | null;
  /** The release to move to on the same branch, when there is one. */
  target: string;
}

const VERSION = /(?<![\d.])(\d{1,2})\.(\d{1,2})(?:\.(\d{1,3}))?(?![\d.])([^\s]*)/;

/** Read a version from a bare number, a package version or a line of `php -v`. */
export function checkVersion(input: string): CheckResult {
  const m = VERSION.exec(input);
  if (!m) return { state: 'unreadable', version: '', row: null, target: '' };

  const major = Number(m[1]);
  const minor = Number(m[2]);
  const patch = m[3] === undefined ? null : Number(m[3]);
  const suffix = m[4];
  const id = `${major}.${minor}`;
  const version = patch === null ? id : `${id}.${patch}`;
  const vendor = /^[-+~]/.test(suffix);

  const branch = BRANCHES.find((b) => b.id === id);
  if (!branch) {
    if (major > 8 || (major === 8 && minor > 6))
      return { state: 'newer', version, row: null, target: '' };
    const row = id === '8.1' ? EOL_BRANCHES[0] : EOL_BRANCHES[1];
    return { state: vendor ? 'vendor' : 'eol', version, row, target: '' };
  }

  const target = `${id}.${branch.fullFix}`;
  const result = (state: CheckState): CheckResult => ({ state, version, row: id, target });
  if (patch === null) return result('needsPatch');
  if (/^-?(alpha|beta|rc|dev)/i.test(suffix)) return result('prerelease');
  if (patch >= branch.fullFix) return result('fixed');
  // A vendor package keeps the old number and carries the fix, so the number proves nothing.
  if (vendor) return result('vendor');
  if (branch.firstFix !== null && patch >= branch.firstFix)
    return result(id === '8.2' ? 'partial82' : 'partial');
  return result('affected');
}
