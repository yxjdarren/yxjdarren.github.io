const { chromium } = require('F:/KUST/2026-硕导资格认定/website-update/.site-tools/node_modules/playwright');
const fs = require('fs');
const path = require('path');
const { pathToFileURL, fileURLToPath } = require('url');
const assert = require('assert/strict');
const root = 'F:/KUST/2026-硕导资格认定/website-update/patents-awards-20261022/yxjdarren.github.io-main';
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(pathToFileURL(path.join(root, 'html_source_file/index.html')).href);
  await page.evaluate(() => localStorage.removeItem('academic-language'));
  await page.reload();
  assert.equal(await page.locator('.project-table tbody tr').count(), 9);
  assert.equal(await page.locator('.software-list > li').count(), 10);
  assert.equal(await page.locator('.cvpr-certificate').count(), 2);
  assert.equal(await page.locator('#honors + ul a[href*="atr2026-third-prize"]').count(), 1);
  assert((await page.locator('#honors + ul > li').count()) >= 35);
  for (const lang of ['zh', 'en']) {
    if (await page.locator('html').getAttribute('data-language') !== lang) await page.locator('#languageToggle').click();
    assert.equal(await page.locator('.student-list:visible > li').count(), 3);
    assert.equal(await page.locator('[data-lang="' + (lang === 'zh' ? 'en' : 'zh') + '"]:visible').count(), 0);
    const text = await page.locator('body').innerText();
    assert(text.includes(lang === 'zh' ? '周润楠' : 'Runnan Zhou'));
    assert(text.includes(lang === 'zh' ? '软件著作权' : 'Software Copyrights'));
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, lang + ' overflow at ' + width);
    }
  }
  const details = await page.evaluate(() => ({
    brokenAnchors: Array.from(document.querySelectorAll('a[href^="#"]')).map(a => a.getAttribute('href')).filter(href => !document.getElementById(href.slice(1))),
    localFiles: Array.from(document.querySelectorAll('link[href],script[src],img[src],a[href$=".pdf"]')).map(e => e.href || e.src).filter(url => url.startsWith('file:')),
    mailto: Array.from(document.querySelectorAll('a[href^="mailto:"]')).map(a => a.getAttribute('href'))
  }));
  assert.deepEqual(details.brokenAnchors, []);
  for (const file of details.localFiles) assert(fs.existsSync(fileURLToPath(file)), file);
  for (const email of details.mailto) assert.equal(email, 'mailto:yaoxinjie@kust.edu.cn');
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ projects: 9, softwareCopyrights: 10, studentsPerLanguage: 3, honors: await page.locator('#honors + ul > li').count(), localFiles: details.localFiles.length, viewports: 5, languages: 2 }, null, 2));
  await browser.close();
})().catch(error => { console.error(error); process.exit(1); });
