import { test, expect, type Page } from '@playwright/test';

const PATH = '/php2shell-anatomy/';
const en = (page: Page) => page.locator('.notice[data-lang="en"]');
const ja = (page: Page) => page.locator('.notice[data-lang="ja"]');

async function check(page: Page, version: string) {
  await en(page).getByLabel('Your PHP version').fill(version);
  await en(page).getByRole('button', { name: 'Check' }).click();
}

test('renders every table with no errors and no third-party requests', async ({ page }) => {
  const errors: string[] = [];
  const external: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('request', (r) => {
    if (!r.url().startsWith('http://localhost:')) external.push(r.url());
  });

  await page.goto(PATH);
  await expect(page).toHaveTitle(/php2shell/i);
  for (const root of [en(page), ja(page)]) {
    await expect(root.locator('h1')).not.toBeEmpty();
    await expect(root.locator('.versions tbody tr')).toHaveCount(7);
    await expect(root.locator('.packages tbody tr')).toHaveCount(12);
    await expect(root.locator('.flaws tbody tr')).toHaveCount(5);
    await expect(root.locator('.wait tbody tr')).toHaveCount(4);
    await expect(root.locator('.timeline tbody tr')).toHaveCount(6);
    await expect(root.locator('.steps > li')).toHaveCount(4);
  }
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
});

test('language button switches English and Japanese, and remembers', async ({ page }) => {
  await page.goto(PATH);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(ja(page)).toBeHidden();
  await page.getByRole('button', { name: '日本語' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
  await expect(en(page)).toBeHidden();
  await expect(page.locator('h1:visible')).toContainText('PHP');
  await expect(ja(page).locator('.packages thead')).toContainText('修正パッケージ');
  await expect(page).toHaveTitle(/修正版/);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
  await page.getByRole('button', { name: 'English' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('version check flags an end-of-life version', async ({ page }) => {
  await page.goto(PATH);
  await check(page, '8.1.30');
  await expect(en(page).locator('.result')).toHaveAttribute('data-state', 'eol');
  await expect(en(page).locator('.result')).toContainText('PHP released no fix');
});

test('version check names the fix, marks the cell and works from the keyboard', async ({
  page,
}) => {
  await page.goto(PATH);
  await en(page).getByLabel('Your PHP version').fill('8.3.6');
  await page.keyboard.press('Enter');
  await expect(en(page).getByRole('status')).toContainText('PHP 8.3.6 is affected');
  await expect(en(page).getByRole('status')).toContainText('8.3.37');
  await expect(en(page).locator('.yours')).toHaveCount(1);
  await expect(en(page).locator('[data-row="8.3"] .yours')).toContainText('8.3.35 and older');

  await check(page, '8.3.37');
  await expect(en(page).locator('.yours')).toHaveCount(1);
  await expect(en(page).locator('[data-row="8.3"] .yours')).toContainText('8.3.37');

  // The answer carries over to the other language.
  await page.getByRole('button', { name: '日本語' }).click();
  await expect(ja(page).getByRole('status')).toContainText('8.3.37 はすべて修正済み');
});

test('typed markup is never rendered', async ({ page }) => {
  await page.goto(PATH);
  await check(page, '8.3.6<img src=x>');
  await expect(page.locator('.result img')).toHaveCount(0);
});

for (const lang of ['en', 'ja']) {
  test(`fits a 390px phone without sideways scrolling (${lang})`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript((l) => localStorage.setItem('p2s_lang', l), lang);
    await page.goto(PATH);
    const root = page.locator(`.notice[data-lang="${lang}"]`);
    await root.locator('input').fill('8.3.6');
    await root.locator('input').press('Enter');
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width).toBeLessThanOrEqual(390);
  });
}

test('the fixed-version table is on the first screen', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(PATH);
  await expect(en(page).locator('.versions')).toBeInViewport({ ratio: 1 });
});

test('without JavaScript the English page still answers the question', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto(`${baseURL}${PATH}`);
  await expect(en(page).locator('.versions')).toBeVisible();
  await expect(en(page).locator('.check')).toBeHidden();
  await expect(ja(page)).toBeHidden();
  await page.close();
});
