// Renders the link preview and touch icon: node promo/stills.cjs
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const og = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await og.goto('file://' + path.resolve(__dirname, 'og.html'));
  await og.evaluate(() => document.fonts.ready);
  await og.screenshot({ path: path.resolve(__dirname, '../public/og.png') });
  const icon = await b.newPage({ viewport: { width: 180, height: 180 } });
  await icon.goto('file://' + path.resolve(__dirname, '../public/favicon.svg'));
  await icon.screenshot({ path: path.resolve(__dirname, '../public/apple-touch-icon.png'), omitBackground: false });
  await b.close();
})();
