const assert = require('node:assert/strict');
const { mkdir, mkdtemp, rm } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const { resolve } = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

async function capture() {
  const { makeServer } = await import('../server.mjs');
  const temp = await mkdtemp(resolve(tmpdir(), 'vitok-screens-'));
  const output = resolve(__dirname, '../../screenshots');
  const database = resolve(temp, 'submission.sqlite');
  const server = makeServer(database);
  let browser;
  try {
    await mkdir(output, { recursive: true });
    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', resolve);
    });
    const base = 'http://127.0.0.1:' + server.address().port;
    browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1480, height: 1000 } });
    page.setDefaultTimeout(12000);
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const screenshot = (surface, name) =>
      surface.screenshot({
        path: resolve(output, name + '.png'),
        animations: 'disabled',
      });

    await page.goto(base);
    await page.locator('.media-card').nth(2).waitFor();
    const sort = page.getByLabel('Сортировка', { exact: true });
    await sort.selectOption('duration');
    await page
      .locator('.media-card')
      .first()
      .getByRole('heading', { name: 'Big Buck Bunny' })
      .waitFor();
    await page.reload();
    assert.equal(await sort.inputValue(), 'duration');
    await screenshot(page, '01-catalog');

    await page.getByRole('button', { name: 'Смотреть обложку: Big Buck Bunny' }).click();
    await page.waitForFunction(() => document.querySelector('video')?.currentTime >= 0.1);
    await page.getByRole('button', { name: 'Пауза видео', exact: true }).click();
    await page.getByLabel('Позиция видео', { exact: true }).fill('19');
    await page.waitForFunction(
      () =>
        !document.querySelector('video').seeking &&
        document.querySelector('video').currentTime >= 18.9,
    );
    assert.ok(
      Math.abs((await page.locator('video').evaluate((video) => video.duration)) - 30) < 0.2,
    );
    await screenshot(page, '02-video');
    await page.getByRole('button', { name: 'Закрыть видео', exact: true }).click();

    await page.goto(base + '/register');
    await page.locator('#auth-form').waitFor();
    await screenshot(page, '03-registration');
    await page.getByLabel('Email', { exact: true }).fill('course-demo@example.test');
    await page.getByLabel('Пароль', { exact: true }).fill('Course-demo-2026');
    await page.getByRole('button', { name: 'Создать аккаунт', exact: true }).click();
    await page
      .getByRole('navigation', { name: 'Основная навигация' })
      .getByRole('link', { name: 'Моя коллекция', exact: true })
      .click();
    await page.getByLabel('Новый плейлист', { exact: true }).fill('Вечерняя подборка');
    await page.getByRole('button', { name: 'Создать плейлист' }).click();
    await page.getByRole('button', { name: 'Добавить: Гимнопедия № 3', exact: true }).click();
    await page.getByRole('button', { name: 'Добавить: Big Buck Bunny', exact: true }).click();
    await page.getByRole('button', { name: 'Сохранить изменения', exact: true }).click();
    await page.getByText('Все изменения сохранены', { exact: true }).waitFor();
    await page.waitForFunction(
      () => document.querySelector('#notice').textContent.trim() === '',
    );
    await screenshot(page, '04-playlist');

    const mobile = await browser.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    mobile.on('pageerror', (error) => errors.push(error.message));
    await mobile.goto(base);
    await mobile.locator('.media-card').nth(2).waitFor();
    assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), 390);
    await mobile.getByRole('button', { name: 'Слушать: Гимнопедия № 3' }).click();
    await mobile.waitForFunction(() => document.querySelector('audio')?.currentTime > 0.1);
    assert.ok(
      Math.abs((await mobile.locator('audio').evaluate((audio) => audio.duration)) - 145) <
        0.2,
    );
    await screenshot(mobile, '05-mobile-player');

    // The extra records only exercise pagination of the temporary test database.
    const fixture = new DatabaseSync(database);
    try {
      const insert = fixture.prepare(
        "INSERT INTO media(title,artist,kind,file) VALUES(?,?,'audio',?)",
      );
      for (let i = 4; i < 14; i++)
        insert.run('Проверочная запись ' + i, 'Локальный тест', 'paging-' + i + '.mp3');
      insert.run(
        'ДлинноеНазвание'.repeat(12),
        'ДлинноеИмяИсполнителя'.repeat(12),
        'paging-14.mp3',
      );
    } finally {
      fixture.close();
    }
    await page.goto(base);
    await page.getByText('Страница 1 из 2', { exact: true }).waitFor();
    assert.equal(await page.locator('.media-card').count(), 12);
    await page.getByRole('button', { name: 'Далее', exact: true }).click();
    await page.getByText('Страница 2 из 2', { exact: true }).waitFor();
    assert.equal(new URL(page.url()).searchParams.get('page'), '2');
    await page.reload();
    await page.getByText('Страница 2 из 2', { exact: true }).waitFor();
    assert.equal(await page.locator('.media-card').count(), 2);
    await page.getByLabel('Сортировка', { exact: true }).selectOption('title');
    await page.getByText('Страница 1 из 2', { exact: true }).waitFor();
    assert.equal(new URL(page.url()).searchParams.has('page'), false);

    await mobile.setViewportSize({ width: 360, height: 800 });
    await mobile.goto(base + '/?q=' + encodeURIComponent('ДлинноеНазвание') + '#catalog');
    await mobile.locator('.media-card').first().waitFor();
    assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), 360);
    await mobile.getByRole('button', { name: 'Список', exact: true }).click();
    await mobile.locator('.media-row').first().waitFor();
    assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), 360);
    assert.deepEqual(errors, []);
    console.log(
      'Сохранено 5 снимков. Проверены пагинация, URL и длинные строки на 360 px. Chromium ' +
        browser.version(),
    );
  } finally {
    await browser?.close();
    if (server.listening) await new Promise((resolve) => server.close(resolve));
    await rm(temp, { recursive: true, force: true });
  }
}

capture().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
