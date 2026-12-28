const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { exec } = require("node:child_process");

const ROOT = __dirname;
const PORT = 4173;
const LAYERS_PATH = path.join(ROOT, "profile-layers.json");
const SOURCE_MD_PATH = path.join(ROOT, "readme.source.md");
const BENTO_RIGHT_PATH = path.join(ROOT, "assets", "bento-right.svg");
const SPIDER_SVG_PATH = path.join(ROOT, "assets", "spider-lavender.svg");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".gif": "image/gif",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildSpiderSvg(color = "#B8A1FF") {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="124" viewBox="0 0 240 124" fill="none">
  <path fill="${color}" fill-rule="evenodd" d="M144 48 C142 38 152 31 163 34 C172 37 174 47 167 54 C160 60 147 58 144 48 Z M149 41 C152 38 157 37 161 38 C156 38.8 152 40.5 149.5 43.2 Z M153 53 C157 54 162 52.5 164 49.5 C161 51.5 157 52.2 153 53 Z" />
  <path fill="${color}" d="M128 57 C127 52 132 49 138 50 C143 51 146 56 143 61 C140 66 133 66 130 62 C128.5 60.5 128 59 128 57 Z" />
  <path fill="${color}" d="M132 56 L76 46.5 L12 48 L75 49 L131 59.2 Z" />
  <path fill="${color}" d="M131 54.5 L98 43.5 C95.5 43 94.5 45.2 96.8 46.8 L112 53 L99.5 46.2 L129.5 57 Z" />
  <path fill="${color}" d="M134 51.5 L127.5 34.5 C126.5 32.5 124.2 33 123.5 35 L121 42.5 L125.2 36.8 L131.6 52.5 Z" />
  <path fill="${color}" d="M138.5 51 L157.5 13.5 C158.3 12 159.6 11.5 161.2 11.6 L192 14 L161 14.2 L141.2 52.5 Z" />
  <path fill="${color}" d="M144 59 L186 55.8 L228 50.5 L186.5 58.3 L143.5 61.8 Z" />
  <path fill="${color}" d="M142.5 61.5 L167 68 L188 73.8 L166 70.2 L141 64 Z" />
  <path fill="${color}" d="M131 61 L106 85.5 L78 113.5 L108.5 87.5 L133.8 63.2 Z" />
  <path fill="${color}" d="M135 63 L123 86.5 L118.5 107.5 L125.6 87.2 L138 64.2 Z" />
</svg>
`;
}

function buildBentoRightSvg(bento) {
  const t = bento.topCard;
  const b = bento.bottomCard;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="264" height="208" viewBox="0 0 264 208" fill="none">
  <defs>
    <clipPath id="top-right-clip">
      <rect x="0.5" y="0.5" width="263" height="95" rx="16" />
    </clipPath>
    <clipPath id="bottom-right-clip">
      <rect x="0.5" y="112.5" width="263" height="95" rx="16" />
    </clipPath>
    <radialGradient id="card-cobalt" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(216 12) scale(168 92)">
      <stop offset="0%" stop-color="${t.glowColor}" stop-opacity="${t.glowOpacity}" />
      <stop offset="50%" stop-color="${t.glowColor}" stop-opacity="${(t.glowOpacity * 0.32).toFixed(2)}" />
      <stop offset="100%" stop-color="#16161E" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="card-lavender" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(216 126) scale(172 96)">
      <stop offset="0%" stop-color="${b.glowColor}" stop-opacity="${b.glowOpacity}" />
      <stop offset="50%" stop-color="${b.glowColor}" stop-opacity="${(b.glowOpacity * 0.32).toFixed(2)}" />
      <stop offset="100%" stop-color="#16161E" stop-opacity="0" />
    </radialGradient>
  </defs>
  <style>
    .card-title { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Helvetica, Arial, sans-serif; font-size: 14px; font-weight: 500; fill: #F5F5F7; }
    .card-sub { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Helvetica, Arial, sans-serif; font-size: 12px; font-weight: 400; fill: #9696A6; }
  </style>
  <g clip-path="url(#top-right-clip)">
    <rect x="0" y="0" width="264" height="96" fill="#16161E" />
    <rect x="0" y="0" width="264" height="96" fill="url(#card-cobalt)" />
    <g transform="translate(24, 24)" stroke="#B8A1FF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <polygon points="9 2 2 5.5 9 9 16 5.5 9 2" />
      <polyline points="2 9.5 9 13 16 9.5" />
      <polyline points="2 13.5 9 17 16 13.5" />
    </g>
    <text x="24" y="64" class="card-title">${esc(t.title)}</text>
    <text x="24" y="80" class="card-sub">${esc(t.subtitle)}</text>
  </g>
  <rect x="0.5" y="0.5" width="263" height="95" rx="16" stroke="#F5F5F7" stroke-opacity="0.08" stroke-width="1" />
  <g clip-path="url(#bottom-right-clip)">
    <rect x="0" y="112" width="264" height="96" fill="#16161E" />
    <rect x="0" y="112" width="264" height="96" fill="url(#card-lavender)" />
    <g transform="translate(24, 136)" stroke="#B8A1FF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <polyline points="12 13 16 9 12 5" />
      <polyline points="6 5 2 9 6 13" />
    </g>
    <text x="24" y="176" class="card-title">${esc(b.title)}</text>
    <text x="24" y="192" class="card-sub">${esc(b.subtitle)}</text>
  </g>
  <rect x="0.5" y="112.5" width="263" height="95" rx="16" stroke="#F5F5F7" stroke-opacity="0.08" stroke-width="1" />
</svg>
`;
}

function socialIconSvg(id, stroke) {
  if (id === "github") {
    return `<svg width="15" height="15" viewBox="0 0 16 16" fill="none">
      <path d="M10 14.66V12a2.4 2.4 0 0 0-.66-1.74c2.1-.24 4.33-1.03 4.33-4.66a3.6 3.6 0 0 0-.96-2.5 3.4 3.4 0 0 0-.06-2.5s-.78-.24-2.58.96a8.9 8.9 0 0 0-4.66 0C3.61.36 2.83.6 2.83.6a3.4 3.4 0 0 0-.06 2.5 3.6 3.6 0 0 0-.96 2.5c0 3.61 2.22 4.42 4.33 4.66A2.4 2.4 0 0 0 5.5 12v2.66" stroke="${stroke}" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5.5 12.66c-2.66.8-3.33-1.33-4-1.66" stroke="${stroke}" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>`;
  }
  if (id === "x") {
    return `<svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M2.5 2.5 L13.5 13.5" stroke="${stroke}" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M13.5 2.5 L2.5 13.5" stroke="${stroke}" strokeWidth="1.5" strokeLinecap="round" />
    </svg>`;
  }
  if (id === "telegram") {
    return `<svg width="15" height="15" viewBox="0 0 16 16" fill="none">
      <line x1="14.5" y1="1.5" x2="7.5" y2="8.5" stroke="${stroke}" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="14.5 1.5 10 14.5 7.5 8.5 1.5 6 14.5 1.5" stroke="${stroke}" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>`;
  }
  return `<svg width="15" height="15" viewBox="0 0 16 16" fill="none">
    <rect x="1.5" y="3" width="13" height="10" rx="2" stroke="${stroke}" strokeWidth="1.5" />
    <polyline points="2 3.5 8 8.5 14 3.5" stroke="${stroke}" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>`;
}

function compileReadmeSource(data) {
  const hero = data.hero;
  const W = hero.width || 848;
  const H = hero.height || 320;

  // Separate background SVG layers vs foreground absolute elements, preserving layer order
  const bgDefs = [];
  const bgShapes = [];
  const fgElements = [];
  let spiderColor = "#B8A1FF";

  hero.layers.forEach((layer, idx) => {
    if (!layer.visible) return;
    if (layer.type === "surface") {
      bgDefs.push(`      <linearGradient id="l-${idx}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="${layer.topColor}" stopOpacity="${layer.topOpacity}" />
        <stop offset="100%" stopColor="${layer.bottomColor}" stopOpacity="${layer.bottomOpacity}" />
      </linearGradient>`);
      bgShapes.push(`    <rect width="${W}" height="${H}" fill="url(#l-${idx})" />`);
    } else if (layer.type === "glow") {
      bgDefs.push(`      <radialGradient id="l-${idx}" cx="${layer.cx}%" cy="${layer.cy}%" r="${layer.r}%">
        <stop offset="0%" stopColor="${layer.color}" stopOpacity="${layer.opacity}" />
        <stop offset="48%" stopColor="${layer.color}" stopOpacity="${(layer.opacity * 0.34).toFixed(2)}" />
        <stop offset="100%" stopColor="${hero.background}" stopOpacity="0" />
      </radialGradient>`);
      bgShapes.push(`    <rect width="${W}" height="${H}" fill="url(#l-${idx})" />`);
    } else if (layer.type === "rim") {
      bgShapes.push(`    <line x1="24" y1="1" x2="${W - 24}" y2="1" stroke="${layer.color}" strokeOpacity="${layer.opacity}" strokeWidth="1" />`);
    } else if (layer.type === "text") {
      fgElements.push(`  <div style={{
    position: 'absolute',
    left: ${Math.round(layer.x)},
    top: ${Math.round(layer.y)},
    display: 'flex',
    fontSize: ${layer.fontSize},
    fontWeight: ${layer.fontWeight || 400},
    color: '${layer.color}',
    letterSpacing: '${layer.letterSpacing}px',
    lineHeight: 1,
    opacity: ${layer.opacity ?? 1},
  }}>
    ${layer.text}
  </div>`);
    } else if (layer.type === "spider") {
      spiderColor = layer.color || "#B8A1FF";
      const transform = layer.rotation ? `, transform: 'rotate(${layer.rotation}deg)'` : "";
      fgElements.push(`  <img
    src="./assets/spider-lavender.svg"
    width={${Math.round(layer.width)}}
    height={${Math.round(layer.height)}}
    style={{
      position: 'absolute',
      left: ${Math.round(layer.x)},
      top: ${Math.round(layer.y)},
      opacity: ${layer.opacity ?? 1}${transform},
    }}
  />`);
    }
  });

  // Update spider vector color
  fs.writeFileSync(SPIDER_SVG_PATH, buildSpiderSvg(spiderColor), "utf-8");

  const blocks = [];

  blocks.push(`\`\`\`aura width=${W} height=${H}
<div style={{
  width: '100%',
  height: '100%',
  background: '${hero.background}',
  display: 'flex',
  fontFamily: 'Inter',
  position: 'relative',
  overflow: 'hidden',
  borderRadius: 16,
  border: '1px solid rgba(245, 245, 247, 0.08)',
}}>
  <svg width="${W}" height="${H}" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
${bgDefs.join("\n")}
    </defs>
${bgShapes.join("\n")}
  </svg>
${fgElements.join("\n")}
</div>
\`\`\``);

  if (data.bento.showCloudsGif || data.bento.showRightCards) {
    fs.writeFileSync(BENTO_RIGHT_PATH, buildBentoRightSvg(data.bento), "utf-8");
    const imgs = [];
    if (data.bento.showCloudsGif) {
      const w = data.bento.showRightCards ? "66.5%" : "100%";
      imgs.push(`  <img src="assets/about-clouds.gif" alt="About — Building things that matter" width="${w}" />`);
    }
    if (data.bento.showRightCards) {
      const w = data.bento.showCloudsGif ? "31%" : "100%";
      imgs.push(`  <img src="assets/bento-right.svg" alt="Interface systems and Design to code" width="${w}" />`);
    }
    blocks.push(`<p align="center">\n${imgs.join("\n")}\n</p>`);
  }

  if (data.stack.visible) {
    const r1 = JSON.stringify(data.stack.row1);
    const r2 = JSON.stringify(data.stack.row2);
    blocks.push(`\`\`\`aura width=848 height=168
<div style={{
  width: '100%',
  height: '100%',
  background: '#16161E',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 16,
  padding: '24px 32px',
  fontFamily: 'Inter',
  position: 'relative',
  overflow: 'hidden',
  borderRadius: 16,
  border: '1px solid rgba(245, 245, 247, 0.08)',
}}>
  <svg width="848" height="168" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <radialGradient id="stack-cobalt" cx="18%" cy="100%" r="52%">
        <stop offset="0%" stopColor="#3455FF" stopOpacity="${data.stack.cobaltOpacity}" />
        <stop offset="50%" stopColor="#3455FF" stopOpacity="${(data.stack.cobaltOpacity * 0.34).toFixed(2)}" />
        <stop offset="100%" stopColor="#16161E" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="stack-lavender" cx="82%" cy="100%" r="54%">
        <stop offset="0%" stopColor="#B8A1FF" stopOpacity="${data.stack.lavenderOpacity}" />
        <stop offset="48%" stopColor="#B8A1FF" stopOpacity="${(data.stack.lavenderOpacity * 0.34).toFixed(2)}" />
        <stop offset="100%" stopColor="#16161E" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="848" height="168" fill="url(#stack-cobalt)" />
    <rect width="848" height="168" fill="url(#stack-lavender)" />
    <line x1="24" y1="1" x2="824" y2="1" stroke="#B8A1FF" strokeOpacity="0.22" strokeWidth="1" />
  </svg>

  <div style={{ display: 'flex', fontSize: 13, fontWeight: 400, color: '#9696A6' }}>
    ${data.stack.label}
  </div>

  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
    <div style={{ display: 'flex', gap: 12 }}>
      {${r1}.map((item) => (
        <div key={item} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          height: 32, padding: '0 14px', borderRadius: 8,
          background: 'rgba(9, 9, 15, 0.68)', border: '1px solid rgba(245, 245, 247, 0.08)',
          fontSize: 13, color: '#F5F5F7',
        }}>
          {item}
        </div>
      ))}
    </div>
    <div style={{ display: 'flex', gap: 12 }}>
      {${r2}.map((item) => (
        <div key={item} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          height: 32, padding: '0 14px', borderRadius: 8,
          background: 'rgba(9, 9, 15, 0.68)', border: '1px solid rgba(245, 245, 247, 0.08)',
          fontSize: 13, color: '#F5F5F7',
        }}>
          {item}
        </div>
      ))}
    </div>
  </div>
</div>
\`\`\``);
  }

  const visibleSocials = data.socials.filter((s) => s.visible);
  if (visibleSocials.length > 0) {
    const socialBlocks = visibleSocials.map((s) => {
      const w = Math.max(104, 62 + s.label.length * 7);
      const bg = s.primary ? "#F5F5F7" : "#16161E";
      const fg = s.primary ? "#09090F" : "#F5F5F7";
      const stroke = s.primary ? "#09090F" : "#9696A6";
      const weight = s.primary ? 700 : 400;
      const border = s.primary ? "" : "\n    border: '1px solid rgba(245, 245, 247, 0.10)',";
      return `\`\`\`aura width=${w} height=38 link="${s.url}" inline align=center
<div style={{ width: '100%', height: '100%', padding: '0 4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
  <div style={{
    width: '100%', height: 36, borderRadius: 8, background: '${bg}',${border}
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    fontFamily: 'Inter', fontSize: 13, fontWeight: ${weight}, color: '${fg}',
  }}>
    ${socialIconSvg(s.id, stroke)}
    <span>${s.label}</span>
  </div>
</div>
\`\`\``;
    });
    blocks.push(socialBlocks.join("\n"));
  }

  if (data.snake.visible) {
    blocks.push(`<br />

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/polvoraa/polvoraa/output/github-contribution-grid-snake-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/polvoraa/polvoraa/output/github-contribution-grid-snake.svg" />
    <img alt="GitHub contribution grid snake animation" src="https://raw.githubusercontent.com/polvoraa/polvoraa/output/github-contribution-grid-snake.svg" width="100%" />
  </picture>
</p>`);
  }

  return blocks.join("\n\n") + "\n";
}

const server = http.createServer((req, res) => {
  const urlPath = req.url.split("?")[0];

  if (req.method === "GET" && urlPath === "/api/layers") {
    const json = fs.readFileSync(LAYERS_PATH, "utf-8");
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(json);
    return;
  }

  if (req.method === "POST" && urlPath === "/api/save") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        fs.writeFileSync(LAYERS_PATH, JSON.stringify(data, null, 2), "utf-8");
        const sourceMd = compileReadmeSource(data);
        fs.writeFileSync(SOURCE_MD_PATH, sourceMd, "utf-8");

        exec("npm run build:readme", { cwd: ROOT }, (err, stdout, stderr) => {
          if (err) {
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ ok: false, error: stderr || err.message }));
            return;
          }
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ ok: true, output: stdout }));
        });
      } catch (e) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }

  // Serve studio.html and static assets
  const rel = urlPath === "/" ? "studio.html" : urlPath.replace(/^\/+/, "");
  const filePath = path.resolve(ROOT, rel);
  if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`\n  README Layer Studio running at http://localhost:${PORT}\n`);
});
