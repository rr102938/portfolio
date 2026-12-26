// Copies the site to public/ and fills in the address of Vercel's visitor stats script.
const fs = require("fs");
let src = "/_vercel/insights/script.js";
try {
  const s = JSON.parse(process.env.VERCEL_OBSERVABILITY_CLIENT_CONFIG).analytics.scriptSrc;
  if (s) src = "/" + s;
} catch {}
fs.mkdirSync("public", { recursive: true });
const html = fs.readFileSync("index.html", "utf8");
fs.writeFileSync("public/index.html", html.replace("/_vercel/insights/script.js", src));
const files = [
  "Rohan-Raigaga-Resume.pdf",
  "googlea03c8042fe21a07f.html",
  "robots.txt",
  "sitemap.xml",
  "preview.png",
  "icon.png",
  "apple-touch-icon.png"
];
for (const f of files) fs.copyFileSync(f, "public/" + f);
