import puppeteer from 'puppeteer';

const pages = [
  { url: 'http://localhost:4321/',         name: 'homepage' },
  { url: 'http://localhost:4321/blog/',    name: 'blog-list' },
  { url: 'http://localhost:4321/blog/chatgpt-vs-claude-for-small-business/', name: 'article' },
  { url: 'http://localhost:4321/blog/ai-tools/best-ai-writing-tools-2026/',       name: 'ai-tools-1' },
  { url: 'http://localhost:4321/blog/ai-tools/best-ai-image-generator-2026/',     name: 'ai-tools-2' },
  { url: 'http://localhost:4321/blog/chatgpt/chatgpt-vs-claude-guide/',           name: 'chatgpt-1' },
  { url: 'http://localhost:4321/blog/chatgpt/best-chatgpt-plugins-2026/',         name: 'chatgpt-2' },
  { url: 'http://localhost:4321/blog/ai-for-business/ai-for-small-business-20-hours/', name: 'business-1' },
  { url: 'http://localhost:4321/blog/ai-news/gpt-5-release-date/',                 name: 'news-1' },
  { url: 'http://localhost:4321/blog/ai-learn/what-is-ai/',                        name: 'learn-1' },
];

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

for (const p of pages) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto(p.url, { waitUntil: 'networkidle0' });
  await page.screenshot({ path: `/Users/ergouzi/Downloads/web/ai-news-site/screenshots/${p.name}.png`, fullPage: true });
  console.log(`✅ ${p.name}.png`);
  await page.close();
}

await browser.close();
console.log('All done');
