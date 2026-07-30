// Check do site: npm i playwright && node test-toggle.js
const { chromium } = require("playwright");
const assert = require("assert");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("file:///C:/Users/gabri/Desktop/portfolio/index.html");

  assert.match(await page.locator("h1").innerText(), /DESENVOLVO SISTEMAS/);
  assert.strictEqual(await page.getAttribute("html", "lang"), "pt-BR");

  await page.click("#lang-toggle");
  assert.match(await page.locator("h1").innerText(), /I BUILD SYSTEMS THAT ACTUALLY RUN/);
  assert.strictEqual(await page.getAttribute("html", "lang"), "en");
  assert.strictEqual(await page.locator("#lang-toggle").innerText(), "PT");
  await page.screenshot({ path: "shot-1440-en.png", fullPage: true });

  await page.click("#lang-toggle");
  assert.match(await page.locator("h1").innerText(), /DESENVOLVO SISTEMAS/);
  assert.strictEqual(await page.getAttribute("html", "lang"), "pt-BR");

  // links externos corretos
  const hrefs = await page.$$eval("a[target=_blank]", as => as.map(a => a.href));
  for (const h of ["octodash", "premierdelivery", "conversas.octoia.org", "wa.me/5521996617668"]) {
    assert.ok(hrefs.some(x => x.includes(h)), "link faltando: " + h);
  }

  await browser.close();
  console.log("TOGGLE OK — PT/EN funcionando, links presentes");
})();
