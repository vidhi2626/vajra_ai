import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrEntryPath = path.join(rootDir, 'dist-ssr', 'entry-server.js');

const PRERENDER_ROUTES = [
  {
    route: '/contact-us',
    title: 'Contact Us: Sales, Support & Enterprise Demos - VAJRA AI | VAJRA Techworks',
    description:
      'Contact VAJRA Techworks Customer Support Team for VAJRA AI inquiries, onboarding, and grievance assistance. Rajkot, Gujarat – 360002, India.',
  },
  {
    route: '/privacy-policy',
    title: 'Privacy Policy - VAJRA AI | VAJRA Techworks',
    description:
      'Learn how VAJRA Techworks collects, secures, and manages merchant and end-user data across VAJRA AI.',
  },
  {
    route: '/terms-and-conditions',
    title: 'Terms and Conditions - VAJRA AI | VAJRA Techworks',
    description:
      'Terms and Conditions governing VAJRA AI B2B SaaS services operated by VAJRA Techworks.',
  },
  {
    route: '/refund-policy',
    title: 'Refund & Cancellation Policy - VAJRA AI | VAJRA Techworks',
    description:
      'Review annual SaaS subscription cancellation, refund eligibility, and billing timelines for VAJRA AI by VAJRA Techworks.',
  },
];

function escapeAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

async function run() {
  const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  for (const { route, title, description } of PRERENDER_ROUTES) {
    const appHtml = render(route);
    const canonicalUrl = `https://vajra-tech.in${route}`;

    let html = templateHtml.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
    html = html.replace(/<title>.*?<\/title>/, `<title>${escapeAttr(title)}</title>`);
    html = html.replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeAttr(description)}" />`,
    );
    html = html.replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonicalUrl}" />\n    <link rel="canonical" href="${canonicalUrl}" />`,
    );

    const outDir = path.join(distDir, route.slice(1));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
    console.log(`[prerender] Wrote ${path.relative(rootDir, path.join(outDir, 'index.html'))}`);
  }
}

run().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
