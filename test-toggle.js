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
  assert.strictEqual(await page.locator(".slide").count(), 7);
  assert.strictEqual(await page.locator(".dots a").count(), 7);
  assert.strictEqual(
    await page.evaluate(() => getComputedStyle(document.querySelector(".slide")).scrollSnapAlign),
    "start"
  );

  // visualizadores de telas (Octo Dash e Premier)
  const octo = '[data-gallery="octo"]', prem = '[data-gallery="premier"]';
  assert.strictEqual(await page.locator(octo + " .shot-count").innerText(), "1/4");
  await page.click(octo + " .shot-next");
  assert.strictEqual(await page.locator(octo + " .shot-count").innerText(), "2/4");
  assert.ok((await page.getAttribute(octo + " .shot-img", "src")).includes("octodash-2"));
  assert.strictEqual(await page.locator(prem + " .shot-count").innerText(), "1/3");
  await page.click(prem + " .shot-next");
  assert.ok((await page.getAttribute(prem + " .shot-img", "src")).includes("premier-2"));
  await page.click(prem + " .shot-img");
  assert.strictEqual(await page.locator("#lightbox").isVisible(), true);
  await page.keyboard.press("ArrowRight");
  assert.ok((await page.getAttribute("#lb-img", "src")).includes("premier-3"));
  await page.keyboard.press("Escape");
  assert.strictEqual(await page.locator("#lightbox").isVisible(), false);
  assert.strictEqual(await page.locator(octo + " .shot-count").innerText(), "2/4");

  // tema claro/escuro
  assert.strictEqual(await page.getAttribute("html", "data-theme"), null);
  await page.click("#theme-toggle");
  assert.strictEqual(await page.getAttribute("html", "data-theme"), "light");
  assert.strictEqual(
    await page.evaluate(() => getComputedStyle(document.body).backgroundColor),
    "rgb(245, 242, 235)"
  );
  await page.reload();
  assert.strictEqual(await page.getAttribute("html", "data-theme"), "light"); // persistiu
  await page.click("#theme-toggle");
  assert.strictEqual(await page.getAttribute("html", "data-theme"), null);

  await browser.close();
  console.log("TOGGLE OK — PT/EN, links, visualizador, lightbox e tema funcionando");
})();
