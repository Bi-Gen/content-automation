// Template Rotator - Genera nuovi stili ogni tot giorni
// ============================================
// Eseguire con: node template-rotator.js
// Schedulato via cron ogni 7 giorni: 0 6 */7 * * cd /var/www/bi-gen-renderer && node template-rotator.js
// ============================================

const fs = require("fs");
const path = require("path");

const TEMPLATES_DIR = path.join(__dirname, "templates");
const ARCHIVE_DIR = path.join(__dirname, "templates/archive");

// Icone SVG per contesto (pulite e minimal)
const ICONS = {
  automation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  ai: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/><path d="M9 14v2"/><path d="M15 14v2"/></svg>`,
  web: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  time: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  rocket: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`,
  content: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  call: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  lightbulb: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  zap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
};

// Mappa badge -> icona
const BADGE_TO_ICON = {
  "NUOVO SERVIZIO": "rocket",
  "SERVIZIO": "check",
  "AUTOMAZIONI": "automation",
  "AUTOMAZIONI & AI": "ai",
  "ANALYTICS": "chart",
  "BUSINESS INTELLIGENCE": "dashboard",
  "CONTENT": "content",
  "CONTENT AUTOMATION": "content",
  "RISPARMIA": "time",
  "AI AGENTS": "ai",
  "DATA-DRIVEN": "chart",
  "GRATUITO": "call",
  "CALL GRATUITA": "call",
  "FAQ": "lightbulb",
  "CHI SONO": "user",
  "DIETRO LE QUINTE": "automation",
  // Default
  "DEFAULT": "zap",
};

// Palette di colori brand con variazioni
const COLOR_PALETTES = [
  { primary: "#6366f1", accent: "#818cf8", bg: "#0a0a0a", name: "indigo" },
  { primary: "#8b5cf6", accent: "#a78bfa", bg: "#0a0a0a", name: "violet" },
  { primary: "#06b6d4", accent: "#22d3ee", bg: "#0a0a0a", name: "cyan" },
  { primary: "#10b981", accent: "#34d399", bg: "#0a0a0a", name: "emerald" },
  { primary: "#f59e0b", accent: "#fbbf24", bg: "#0a0a0a", name: "amber" },
];

// Effetti disponibili per video (più sottili e puliti)
const VIDEO_EFFECTS = [
  {
    name: "particles-subtle",
    css: `
      .particle { position: absolute; width: 3px; height: 3px; background: {{primary}}; border-radius: 50%; opacity: 0.3; }
      @keyframes float { 0%,100% { transform: translateY(0); opacity: 0.3; } 50% { transform: translateY(-15px); opacity: 0.5; } }
    `,
  },
  {
    name: "gradient-glow",
    css: `
      .glow-orb { position: absolute; border-radius: 50%; filter: blur(100px); opacity: 0.2; }
      @keyframes breathe { 0%,100% { transform: scale(1); opacity: 0.2; } 50% { transform: scale(1.1); opacity: 0.25; } }
    `,
  },
  {
    name: "corner-accents",
    css: `
      .corner { position: absolute; width: 100px; height: 100px; border: 2px solid {{primary}}40; }
      .corner-tl { top: 40px; left: 40px; border-right: none; border-bottom: none; }
      .corner-br { bottom: 40px; right: 40px; border-left: none; border-top: none; }
    `,
  },
];

// Layout disponibili per slide (più puliti)
const SLIDE_LAYOUTS = [
  { name: "centered", align: "center", titleSize: "2.5rem" },
  { name: "left-aligned", align: "left", titleSize: "2.8rem" },
];

// Genera un nuovo template video con icona
function generateVideoTemplate(palette, effect) {
  const effectCss = effect.css.replace(/\{\{primary\}\}/g, palette.primary);

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');

    body {
      width: 1080px;
      height: 1920px;
      background: ${palette.bg};
      font-family: 'Inter', sans-serif;
      color: white;
      overflow: hidden;
      position: relative;
    }

    .container {
      position: relative;
      z-index: 10;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 80px;
      text-align: center;
    }

    .logo {
      width: 160px;
      margin-bottom: 50px;
      opacity: 0;
      animation: fadeIn 0.8s ease forwards;
    }

    .badge-row {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 40px;
      opacity: 0;
      animation: fadeIn 0.6s ease 0.3s forwards;
    }

    .badge-icon {
      width: 28px;
      height: 28px;
      color: ${palette.primary};
    }

    .badge {
      display: inline-block;
      padding: 10px 24px;
      background: ${palette.primary}15;
      border: 1px solid ${palette.primary}50;
      border-radius: 24px;
      font-size: 0.9rem;
      font-weight: 600;
      color: ${palette.primary};
      text-transform: uppercase;
      letter-spacing: 2px;
    }

    .title {
      font-size: 3.8rem;
      font-weight: 800;
      line-height: 1.15;
      margin-bottom: 24px;
      color: white;
      opacity: 0;
      animation: slideUp 0.8s ease 0.5s forwards;
    }

    .price {
      font-size: 2.2rem;
      font-weight: 600;
      color: ${palette.accent};
      margin-bottom: 50px;
      opacity: 0;
      animation: slideUp 0.8s ease 0.7s forwards;
    }

    .features {
      display: flex;
      flex-direction: column;
      gap: 18px;
      margin-bottom: 60px;
    }

    .feature {
      display: flex;
      align-items: center;
      gap: 14px;
      font-size: 1.4rem;
      color: #d4d4d4;
      opacity: 0;
      animation: slideIn 0.6s ease forwards;
    }

    .feature:nth-child(1) { animation-delay: 0.9s; }
    .feature:nth-child(2) { animation-delay: 1.1s; }
    .feature:nth-child(3) { animation-delay: 1.3s; }

    .feature .check-icon {
      width: 26px;
      height: 26px;
      color: ${palette.primary};
      flex-shrink: 0;
    }

    .cta {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      padding: 22px 44px;
      background: ${palette.primary};
      border-radius: 14px;
      font-size: 1.4rem;
      font-weight: 700;
      color: white;
      opacity: 0;
      animation: pulse 2s ease 1.5s infinite, fadeIn 0.6s ease 1.5s forwards;
    }

    .cta svg {
      width: 20px;
      height: 20px;
    }

    /* Effect: ${effect.name} */
    ${effectCss}

    @keyframes fadeIn { to { opacity: 1; } }
    @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes slideIn { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
    @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.02); } }

    .effect-container {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
    }
  </style>
</head>
<body>
  <div class="effect-container" id="effects"></div>

  <div class="container">
    <img src="logo-bigen.png" alt="BI.Gen" class="logo">
    <div class="badge-row">
      <span class="badge-icon">{{badgeIcon}}</span>
      <div class="badge">{{badge}}</div>
    </div>
    <h1 class="title">{{title}}</h1>
    <div class="price">{{priceText}}</div>
    <div class="features">
      <div class="feature">
        <span class="check-icon">${ICONS.check}</span>
        <span>{{feature1}}</span>
      </div>
      <div class="feature">
        <span class="check-icon">${ICONS.check}</span>
        <span>{{feature2}}</span>
      </div>
      <div class="feature">
        <span class="check-icon">${ICONS.check}</span>
        <span>{{feature3}}</span>
      </div>
    </div>
    <div class="cta">{{cta}} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
  </div>

  <script>
    const container = document.getElementById('effects');
    ${
      effect.name === "particles-subtle"
        ? `
    for(let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.top = Math.random() * 100 + '%';
      p.style.animation = 'float ' + (4 + Math.random() * 3) + 's ease-in-out infinite';
      p.style.animationDelay = Math.random() * 5 + 's';
      container.appendChild(p);
    }`
        : effect.name === "gradient-glow"
        ? `
    const orb1 = document.createElement('div');
    orb1.className = 'glow-orb';
    orb1.style.cssText = 'width: 400px; height: 400px; background: ${palette.primary}; top: 10%; right: -10%; animation: breathe 6s ease-in-out infinite;';
    container.appendChild(orb1);
    const orb2 = document.createElement('div');
    orb2.className = 'glow-orb';
    orb2.style.cssText = 'width: 300px; height: 300px; background: ${palette.accent}; bottom: 20%; left: -5%; animation: breathe 5s ease-in-out infinite 1s;';
    container.appendChild(orb2);`
        : `
    const cornerTL = document.createElement('div');
    cornerTL.className = 'corner corner-tl';
    container.appendChild(cornerTL);
    const cornerBR = document.createElement('div');
    cornerBR.className = 'corner corner-br';
    container.appendChild(cornerBR);`
    }
  </script>
</body>
</html>`;
}

// Genera un nuovo template slide con icona
function generateSlideTemplate(palette, layout) {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');

    body {
      width: 1080px;
      height: 1080px;
      background: ${palette.bg};
      font-family: 'Inter', sans-serif;
      color: white;
      position: relative;
      overflow: hidden;
    }

    .glow {
      position: absolute;
      width: 450px;
      height: 450px;
      background: ${palette.primary};
      border-radius: 50%;
      filter: blur(150px);
      opacity: 0.12;
      top: -80px;
      right: -80px;
    }

    .container {
      position: relative;
      z-index: 10;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      ${layout.align === "center" ? "align-items: center; text-align: center;" : "align-items: flex-start; text-align: left;"}
      padding: 80px;
    }

    .badge-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 28px;
    }

    .badge-icon {
      width: 22px;
      height: 22px;
      color: ${palette.primary};
    }

    .badge {
      display: inline-block;
      padding: 8px 20px;
      background: ${palette.primary}15;
      border: 1px solid ${palette.primary}50;
      border-radius: 18px;
      font-size: 0.8rem;
      font-weight: 600;
      color: ${palette.primary};
      text-transform: uppercase;
      letter-spacing: 2px;
    }

    .title {
      font-size: ${layout.titleSize};
      font-weight: 800;
      line-height: 1.2;
      margin-bottom: 16px;
      color: white;
    }

    .price {
      font-size: 1.4rem;
      font-weight: 600;
      color: ${palette.accent};
      margin-bottom: 36px;
    }

    .features {
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin-bottom: 36px;
    }

    .feature {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.05rem;
      color: #d4d4d4;
    }

    .feature .check-icon {
      width: 20px;
      height: 20px;
      color: ${palette.primary};
      flex-shrink: 0;
    }

    .cta {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 16px 32px;
      background: ${palette.primary};
      border-radius: 12px;
      font-size: 1.05rem;
      font-weight: 700;
      color: white;
    }

    .cta svg {
      width: 16px;
      height: 16px;
    }

    .logo {
      position: absolute;
      bottom: 50px;
      ${layout.align === "center" ? "left: 50%; transform: translateX(-50%);" : "left: 80px;"}
      width: 100px;
      opacity: 0.7;
    }
  </style>
</head>
<body>
  <div class="glow"></div>

  <div class="container">
    <div class="badge-row">
      <span class="badge-icon">{{badgeIcon}}</span>
      <div class="badge">{{badge}}</div>
    </div>
    <h1 class="title">{{title}}</h1>
    <div class="price">{{priceText}}</div>
    <div class="features">
      <div class="feature">
        <span class="check-icon">${ICONS.check}</span>
        <span>{{feature1}}</span>
      </div>
      <div class="feature">
        <span class="check-icon">${ICONS.check}</span>
        <span>{{feature2}}</span>
      </div>
      <div class="feature">
        <span class="check-icon">${ICONS.check}</span>
        <span>{{feature3}}</span>
      </div>
    </div>
    <div class="cta">{{cta}} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
  </div>

  <img src="logo-bigen.png" alt="BI.Gen" class="logo">
</body>
</html>`;
}

// Funzione per ottenere l'icona in base al badge
function getIconForBadge(badge) {
  const normalizedBadge = badge.toUpperCase().trim();
  const iconKey = BADGE_TO_ICON[normalizedBadge] || BADGE_TO_ICON["DEFAULT"];
  return ICONS[iconKey];
}

// Funzione principale di rotazione
async function rotateTemplates() {
  console.log("🔄 Inizio rotazione template...\n");

  // Crea cartella archive se non esiste
  if (!fs.existsSync(ARCHIVE_DIR)) {
    fs.mkdirSync(ARCHIVE_DIR, { recursive: true });
  }

  // Genera timestamp per archiviazione
  const timestamp = new Date().toISOString().split("T")[0];

  // Seleziona palette e effetti casuali
  const palette = COLOR_PALETTES[Math.floor(Math.random() * COLOR_PALETTES.length)];
  const videoEffect = VIDEO_EFFECTS[Math.floor(Math.random() * VIDEO_EFFECTS.length)];
  const slideLayout = SLIDE_LAYOUTS[Math.floor(Math.random() * SLIDE_LAYOUTS.length)];

  console.log(`📎 Palette selezionata: ${palette.name}`);
  console.log(`✨ Effetto video: ${videoEffect.name}`);
  console.log(`📐 Layout slide: ${slideLayout.name}\n`);

  // Archivia template esistenti (solo quelli generati automaticamente)
  const autoTemplates = [
    "video-style-auto.html",
    "slide-style-auto.html",
  ];

  for (const template of autoTemplates) {
    const srcPath = path.join(TEMPLATES_DIR, template);
    if (fs.existsSync(srcPath)) {
      const archiveName = `${timestamp}-${template}`;
      const destPath = path.join(ARCHIVE_DIR, archiveName);
      fs.copyFileSync(srcPath, destPath);
      console.log(`📦 Archiviato: ${template} → archive/${archiveName}`);
    }
  }

  // Genera nuovi template
  const newVideoTemplate = generateVideoTemplate(palette, videoEffect);
  const newSlideTemplate = generateSlideTemplate(palette, slideLayout);

  // Salva nuovi template
  fs.writeFileSync(path.join(TEMPLATES_DIR, "video-style-auto.html"), newVideoTemplate);
  console.log("✅ Generato: video-style-auto.html");

  fs.writeFileSync(path.join(TEMPLATES_DIR, "slide-style-auto.html"), newSlideTemplate);
  console.log("✅ Generato: slide-style-auto.html");

  // Aggiorna il file degli stili disponibili
  const stylesConfig = {
    lastRotation: new Date().toISOString(),
    currentPalette: palette.name,
    currentVideoEffect: videoEffect.name,
    currentSlideLayout: slideLayout.name,
    videoStyles: [
      "video-promo-v2.html",
      "video-style-minimal.html",
      "video-style-bold.html",
      "video-style-neon.html",
      "video-style-auto.html",
    ],
    slideStyles: [
      "promo-service.html",
      "slide-style-gradient.html",
      "slide-style-minimal.html",
      "slide-style-bold.html",
      "slide-style-auto.html",
    ],
  };

  fs.writeFileSync(
    path.join(__dirname, "styles-config.json"),
    JSON.stringify(stylesConfig, null, 2)
  );
  console.log("📝 Aggiornato: styles-config.json");

  // Pulisci archivio vecchio (mantieni solo ultimi 30 giorni)
  const archiveFiles = fs.readdirSync(ARCHIVE_DIR);
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  let cleaned = 0;
  for (const file of archiveFiles) {
    const dateMatch = file.match(/^(\d{4}-\d{2}-\d{2})/);
    if (dateMatch) {
      const fileDate = new Date(dateMatch[1]);
      if (fileDate < thirtyDaysAgo) {
        fs.unlinkSync(path.join(ARCHIVE_DIR, file));
        cleaned++;
      }
    }
  }

  if (cleaned > 0) {
    console.log(`🗑️ Puliti ${cleaned} template più vecchi di 30 giorni`);
  }

  console.log("\n✅ Rotazione completata!");
  console.log(`\n📊 Template disponibili:`);
  console.log(`   - Video: ${stylesConfig.videoStyles.length} stili`);
  console.log(`   - Slide: ${stylesConfig.slideStyles.length} stili`);

  return stylesConfig;
}

// Esegui se chiamato direttamente
if (require.main === module) {
  rotateTemplates().catch(console.error);
}

module.exports = {
  rotateTemplates,
  generateVideoTemplate,
  generateSlideTemplate,
  getIconForBadge,
  ICONS,
  BADGE_TO_ICON
};
