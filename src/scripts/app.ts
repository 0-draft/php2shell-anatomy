import { content, nb, type Lang } from '../i18n';
import { checkVersion } from '../logic';

const LANGS: Lang[] = ['en', 'ja'];

function notice(lang: Lang): HTMLElement {
  return document.querySelector<HTMLElement>(`.notice[data-lang="${lang}"]`)!;
}

/** Show the verdict and mark where the typed version sits in the table. */
function check(lang: Lang, input: string): void {
  const t = content[lang];
  const root = notice(lang);
  const { state, version, row, target } = checkVersion(input);
  const [verdict, action] = t.results[state];
  // Only digits and dots from the input ever reach the markup.
  const fill = (s: string) => nb(s).replaceAll('{v}', version).replaceAll('{t}', target);

  const result = root.querySelector<HTMLElement>('.result')!;
  result.dataset.state = state;
  result.innerHTML =
    `<p><strong>${fill(verdict)}</strong> ${fill(action)}</p>` +
    (state === 'affected' || state === 'partial' || state === 'partial82'
      ? `<p>${t.vendorNote}</p>`
      : '');

  root.querySelectorAll('.yours').forEach((el) => {
    el.classList.remove('yours');
    el.querySelector('.tag')?.remove();
  });
  const col = state === 'partial82' ? 'partial' : state;
  const tr = row && root.querySelector(`.versions [data-row="${row}"]`);
  if (!tr) return;
  const cell = tr.querySelector(`[data-col="${col}"]:not([rowspan])`) ?? tr.querySelector('th')!;
  cell.classList.add('yours');
  const tag = document.createElement('span');
  tag.className = 'tag';
  tag.textContent = t.yours;
  cell.append(tag);
}

/** Switch language and keep the same section under the reader's eyes. */
function switchTo(lang: Lang): void {
  const from = notice(lang === 'en' ? 'ja' : 'en');
  const sections = (root: HTMLElement) => [...root.querySelectorAll<HTMLElement>('section')];
  const i = sections(from).findLastIndex((s) => s.getBoundingClientRect().top <= 80);
  const offset = i < 0 ? 0 : sections(from)[i].getBoundingClientRect().top;

  document.documentElement.lang = lang;
  document.title = content[lang].title;
  if (i >= 0) window.scrollBy(0, sections(notice(lang))[i].getBoundingClientRect().top - offset);
  try {
    localStorage.setItem('p2s_lang', lang);
  } catch {
    /* storage blocked: the choice lasts for this visit */
  }
}

export function init(): void {
  if (document.documentElement.lang === 'ja') document.title = content.ja.title;

  for (const lang of LANGS) {
    const root = notice(lang);
    const other: Lang = lang === 'en' ? 'ja' : 'en';
    root.querySelector('.switch')!.addEventListener('click', () => {
      switchTo(other);
      notice(other).querySelector<HTMLElement>('.switch')!.focus({ preventScroll: true });
    });
    root.querySelector('form')!.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = root.querySelector('input')!.value;
      notice(other).querySelector('input')!.value = value;
      LANGS.forEach((l) => check(l, value));
    });
  }
}
