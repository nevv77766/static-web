// Check do site: npm i playwright && node test-toggle.js
const { chromium } = require("playwright");
const assert = require("assert");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("file:///C:/Users/gabri/Desktop/portfolio/index.html");

  assert.match(await page.locator("h1").innerText(), /DESENVOLVEDOR/);
  assert.strictEqual(await page.getAttribute("html", "lang"), "pt-BR");

  await page.click("#lang-toggle");
  assert.match(await page.locator("h1").innerText(), /DEVELOPER/);
  assert.strictEqual(await page.getAttribute("html", "lang"), "en");
  assert.strictEqual(await page.locator("#lang-toggle").innerText(), "PT");

  await page.click("#lang-toggle");
  assert.match(await page.locator("h1").innerText(), /DESENVOLVEDOR/);
  assert.strictEqual(await page.getAttribute("html", "lang"), "pt-BR");

  // links externos corretos
  const hrefs = await page.$$eval("a[target=_blank]", as => as.map(a => a.href));
  for (const h of ["octodash", "premierdelivery", "conversas.octoia.org", "wa.me/5521996617668"]) {
    assert.ok(hrefs.some(x => x.includes(h)), "link faltando: " + h);
  }

  // scroll-snap fullscreen ativo
  assert.strictEqual(
    await page.evaluate(() => getComputedStyle(document.documentElement).scrollSnapType),
    "y mandatory"
  );
  assert.strictEqual(await page.locator(".slide").count(), 8);
  assert.strictEqual(
    await page.evaluate(() => getComputedStyle(document.querySelector(".slide")).scrollSnapAlign),
    "start"
  );

  // visualizador de telas do Octo Dash
  assert.strictEqual(await page.locator("#octo-count").innerText(), "1/4");
  await page.click(".browser .shot-next");
  assert.strictEqual(await page.locator("#octo-count").innerText(), "2/4");
  assert.ok((await page.getAttribute("#octo-shot", "src")).includes("octodash-2"));
  await page.click("#octo-shot");
  assert.strictEqual(await page.locator("#lightbox").isVisible(), true);
  await page.keyboard.press("ArrowRight");
  assert.strictEqual(await page.locator("#octo-count").innerText(), "3/4");
  await page.keyboard.press("Escape");
  assert.strictEqual(await page.locator("#lightbox").isVisible(), false);

  await browser.close();
  console.log("TOGGLE OK — PT/EN, links, visualizador e lightbox funcionando");
})();
