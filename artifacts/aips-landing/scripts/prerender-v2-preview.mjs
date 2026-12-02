// Writes noindex static shells for the v2 design preview so the paths exist on the static host.
// Runs only when the build was made with VITE_V2_PREVIEW=1. Never add these paths to the sitemap or llms.txt.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

if (process.env.VITE_V2_PREVIEW !== "1") {
  console.log("[v2-preview] flag not set; no preview shells written");
  process.exit(0);
}
const DIST = path.join(path.dirname(fileURLToPath(import.meta.url)), "../dist/public");
const template = fs.readFileSync(path.join(DIST, "index.html"), "utf8");
const services = JSON.parse(fs.readFileSync(path.join(DIST, "../../data/services.json"), "utf8")).services.map((s) => s.slug);
const SUBS = ["", "/tools", "/services", "/guide", "/styleguide", "/product/chatgpt-plus-bangladesh", "/product/claude-pro-bangladesh",
  ...services.map((slug) => `/service/${slug}`), ...["students", "freelancers", "smb", "creators", "developers", "educators"].map((k) => `/segment/${k}`)];
const LOCALES = ["", "/bn", "/en-XA"];
const shell = template
  .replace(/<title>[\s\S]*?<\/title>/, "<title>v2 preview | AI Premium Shop</title>")
  .replace(/<meta name="robots"[^>]*>\s*/gi, "")
  .replace(/\s*<link\s+rel="canonical"[^>]*>/gi, "")
  .replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>/g, "")
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, "")
  .replace("</head>", '<meta name="robots" content="noindex, nofollow">\n</head>')
  .replace(/<div id="root">[\s\S]*<\/div>(\s*<\/body>)/, '<div id="root"></div>$1');
let count = 0;
for (const locale of LOCALES) for (const sub of SUBS) {
  const dir = path.join(DIST, "__preview/v2", locale, sub);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), shell);
  count += 1;
}
