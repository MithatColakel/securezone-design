// Render the images the viewer shows on the canvas. Run after tools/build_data.py.
//   PLAYWRIGHT_BROWSERS_PATH=... node tools/shoot.cjs [levels] | changed [levels]
// changed: only frames whose files differ from the last commit of this site, or that have no image.
//          A changed shared file (image, font, style) renders everything again. Images of removed frames are deleted.
// levels: micro (0.15x), thumb (0.5x), full (1x), ds (Design System cards). Default: all.
// Only local files load. Every other request is blocked and listed (no network, no Apple host).
const { chromium } = require(process.env.PW || '/usr/lib/node_modules/playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname);
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'viewer/data.json'), 'utf8'));
const ONLY = process.argv[2] === 'changed';
const want = new Set(((ONLY ? process.argv[3] : process.argv[2]) || 'micro,thumb,full,ds').split(','));
const LEVELS = [['micro', 0.15, 70], ['thumb', 0.5, 72], ['full', 1, 84]];
const boards = data.pages.flatMap(p => p.boards);
const blocked = new Set();

let stale = () => true;
if (ONLY) {
  const git = (...a) => require('child_process').execFileSync('git', ['-C', ROOT, ...a], { maxBuffer: 1 << 28 }).toString().split('\0').filter(Boolean);
  const dirs = ['design-canvas', 'design-paywalls', 'design-system'];
  const diff = new Set([...git('diff', 'HEAD', '--name-only', '--no-renames', '-z', '--', ...dirs), ...git('ls-files', '-o', '--exclude-standard', '-z', '--', ...dirs)]);
  const langs = ['design-canvas/all-languages/', 'design-paywalls/all-languages/'], isLang = f => langs.some(d => f.startsWith(d));
  const shared = [...diff].filter(f => !isLang(f) && !/\.dc\.html$|canvas\.json$|\.md$|components\/[^/]+\/preview\.html$/.test(f));
  const langDirs = new Set([...diff].filter(isLang).map(f => path.dirname(f).split('/').slice(0, 3).join('/')));
  if (shared.length) console.log('shared files changed, rendering everything:', shared.slice(0, 5).join(', '));
  stale = (file, out) => shared.length > 0 || diff.has(file) || [...langDirs].some(d => file.startsWith(d + '/')) || !fs.existsSync(out);
  const keep = new Set([...boards.flatMap(b => LEVELS.map(l => l[0] + '/' + b.id + '.jpg')), ...data.ds.groups.flatMap(g => g.cards).map(c => 'ds/' + c.id + '.jpg')]);
  const walk = d => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]) : [];
  const gone = walk(path.join(ROOT, 'shots')).filter(f => !keep.has(path.relative(path.join(ROOT, 'shots'), f)));
  for (const f of gone) fs.unlinkSync(f);
  if (gone.length) console.log(`removed ${gone.length} images of removed frames`);
}

async function pool(items, k, fn) {
  let i = 0;
  await Promise.all(Array.from({ length: k }, async (_, w) => { while (i < items.length) { const it = items[i++]; await fn(it, w); } }));
}
async function newContext(browser, dsf) {
  const ctx = await browser.newContext({ deviceScaleFactor: dsf });
  await ctx.route('**/*', route => {
    const u = route.request().url();
    if (u.startsWith('file:') || u.startsWith('data:') || u.startsWith('blob:')) return route.continue();
    blocked.add(u.split('?')[0]);
    return route.abort();
  });
  return ctx;
}
async function shoot(page, file, w, h, out, q) {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await page.setViewportSize({ width: w, height: h });
  await page.goto('file://' + path.join(ROOT, file), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, type: 'jpeg', quality: q });
  return page.evaluate(() => document.documentElement.scrollWidth);
}

(async () => {
  const browser = await chromium.launch();
  const wide = [];
  for (const [dir, dsf, q] of LEVELS) {
    if (!want.has(dir)) continue;
    const ctx = await newContext(browser, dsf);
    const pages = await Promise.all([0, 1, 2, 3].map(() => ctx.newPage()));
    const todo = boards.filter(b => stale(b.file.split('?')[0], path.join(ROOT, 'shots', dir, b.id + '.jpg')));
    await pool(todo, 4, async (b, w) => {
      const sw = await shoot(pages[w], b.file, b.w, b.h, path.join(ROOT, 'shots', dir, b.id + '.jpg'), q);
      if (sw > b.w) wide.push(b.id);
    });
    await ctx.close();
    console.log(`${dir}: ${todo.length} of ${boards.length} boards`);
  }
  if (want.has('ds')) {
    const ctx = await newContext(browser, 1);
    const page = await ctx.newPage();
    const cards = data.ds.groups.flatMap(g => g.cards).filter(c => stale(c.file, path.join(ROOT, 'shots/ds', c.id + '.jpg')));
    for (const c of cards) {
      const sw = await shoot(page, c.file, c.w, c.h, path.join(ROOT, 'shots/ds', c.id + '.jpg'), 84);
      if (sw > c.w) wide.push('ds:' + c.id);
    }
    console.log(`ds: ${cards.length} cards`);
  }
  await browser.close();
  if (wide.length) console.log('WIDER than the board (page-level sideways scroll):', [...new Set(wide)].join(', '));
  if (blocked.size) { console.log('BLOCKED requests (not local files):', [...blocked].join(', ')); process.exitCode = 3; }
})().catch(e => { console.error(e); process.exit(1); });
