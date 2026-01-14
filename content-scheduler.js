require("dotenv").config();
/**
 * Content Scheduler v2 - Genera contenuti giornalieri per Instagram
 * Eseguito via cron ogni mattina alle 07:00
 *
 * INCLUDE:
 * - Validazione placeholder
 * - Icone contestuali per badge
 * - Rotazione stili automatica
 * - Caption standardizzate
 */

const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const FormData = require("form-data");
const fetch = require("node-fetch");
const { execSync } = require("child_process");
const {
  CONTENT_POOL,
  getDailyContent,
  VIDEO_STYLES,
  SLIDE_STYLES,
  CAROUSEL_STYLES,
  getRandomStyle
} = require("./content-pool");
const { getIconForBadge, ICONS } = require("./template-rotator");

const TEMPLATES_DIR = path.join(__dirname, "templates");
const OUTPUT_DIR = path.join(__dirname, "output");

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

const POST_TYPE_EMOJI = {
  reel: "🎬",
  story: "📱",
  post: "📸",
  carousel: "🎠"
};

const STYLE_NAMES = {
  "video-anim-neural-v2.html": "Neural Network AI",
  "video-anim-dataflow-v2.html": "Data Flow Pipeline",
  "video-anim-isometric-v2.html": "3D Isometric",
  "video-promo-v2.html": "Particles",
  "video-style-minimal.html": "Minimal Lines",
  "video-style-bold.html": "Bold Shapes",
  "video-style-neon.html": "Neon Grid",
  "video-style-auto.html": "Auto Generated",
  "promo-service.html": "Classic",
  "slide-style-gradient.html": "Gradient",
  "slide-style-minimal.html": "Minimal",
  "slide-style-bold.html": "Bold",
  "slide-style-auto.html": "Auto Generated"
};

// ============================================
// VALIDAZIONE PLACEHOLDER
// ============================================
function validateHtml(html, templateName) {
  const placeholderRegex = /\{\{[a-zA-Z0-9_]+\}\}/g;
  const remainingPlaceholders = html.match(placeholderRegex);

  if (remainingPlaceholders && remainingPlaceholders.length > 0) {
    const uniquePlaceholders = [...new Set(remainingPlaceholders)];
    return {
      valid: false,
      error: `Template ${templateName} ha placeholder non sostituiti: ${uniquePlaceholders.join(", ")}`
    };
  }
  return { valid: true };
}

// ============================================
// SOSTITUZIONE PLACEHOLDER
// ============================================
function replaceBasicPlaceholders(html, data) {
  // Badge e icona contestuale
  if (data.badge) {
    html = html.replace(/\{\{badge\}\}/g, data.badge);
    try {
      const badgeIcon = getIconForBadge(data.badge);
      html = html.replace(/\{\{badgeIcon\}\}/g, badgeIcon);
    } catch (e) {
      // Se getIconForBadge non esiste, usa un fallback
      html = html.replace(/\{\{badgeIcon\}\}/g, '');
    }
  }

  // Altri placeholder standard
  if (data.title) html = html.replace(/\{\{title\}\}/g, data.title);
  if (data.subtitle) html = html.replace(/\{\{subtitle\}\}/g, data.subtitle);
  if (data.priceText) html = html.replace(/\{\{priceText\}\}/g, data.priceText);
  if (data.cta) html = html.replace(/\{\{cta\}\}/g, data.cta);
  if (data.footer) html = html.replace(/{{footer}}/g, data.footer);
  if (data.ctaSub) html = html.replace(/\{\{ctaSub\}\}/g, data.ctaSub);
  if (data.number !== undefined) html = html.replace(/{{number}}/g, String(data.number));
  if (data.dot1 !== undefined) html = html.replace(/{{dot1}}/g, data.dot1);
  if (data.dot2 !== undefined) html = html.replace(/{{dot2}}/g, data.dot2);
  if (data.dot3 !== undefined) html = html.replace(/{{dot3}}/g, data.dot3);
  if (data.dot4 !== undefined) html = html.replace(/{{dot4}}/g, data.dot4);
  if (data.num !== undefined) html = html.replace(/\{\{num\}\}/g, String(data.num));
  if (data.description) html = html.replace(/\{\{description\}\}/g, data.description);
  if (data.current !== undefined) html = html.replace(/\{\{current\}\}/g, String(data.current));
  if (data.total !== undefined) html = html.replace(/\{\{total\}\}/g, String(data.total));
  if (data.progress !== undefined) html = html.replace(/\{\{progress\}\}/g, String(data.progress));

  // Features list
  if (data.features && Array.isArray(data.features)) {
    const checkIcon = ICONS?.check || '✓';
    const featuresHtml = data.features.map(f =>
      `<div class="feature"><span class="check-icon">${checkIcon}</span> ${f}</div>`
    ).join("\n");
    html = html.replace(/\{\{features\}\}/g, featuresHtml);

    if (data.features[0]) html = html.replace(/\{\{feature1\}\}/g, data.features[0]);
    if (data.features[1]) html = html.replace(/\{\{feature2\}\}/g, data.features[1]);
    if (data.features[2]) html = html.replace(/\{\{feature3\}\}/g, data.features[2]);
  }

  return html;
}

// ============================================
// GENERAZIONE SLIDE
// ============================================
async function generateSlide(templateName, data, outputPath) {
  const templatePath = path.join(TEMPLATES_DIR, templateName);
  let html = fs.readFileSync(templatePath, "utf8");

  html = replaceBasicPlaceholders(html, data);

  // VALIDAZIONE
  const validation = validateHtml(html, templateName);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1080 } });
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.screenshot({ path: outputPath, type: "png" });
  await browser.close();

  return outputPath;
}

// ============================================
// GENERAZIONE VIDEO
// ============================================
async function generateVideo(templateName, data, outputDir) {
  const templatePath = path.join(TEMPLATES_DIR, templateName);
  let html = fs.readFileSync(templatePath, "utf8");

  html = replaceBasicPlaceholders(html, data);

  // Fallback per video-promo-v2.html (template legacy)
  if (templateName === "video-promo-v2.html") {
    if (data.badge) html = html.replace(/NUOVO SERVIZIO/g, data.badge);
    if (data.title) html = html.replace(/Sito Web Professionale/g, data.title);
    if (data.priceText) {
      const priceMatch = data.priceText.match(/(\d+)/);
      if (priceMatch) {
        html = html.replace(/349/g, priceMatch[1]);
      }
    }
    if (data.features && data.features.length >= 3) {
      const featureRegex = /<div class="feature">.*?<\/div>/gs;
      const matches = html.match(featureRegex);
      if (matches && matches.length >= 3) {
        html = html.replace(matches[0], `<div class="feature"><span class="feature-icon">✓</span> ${data.features[0]}</div>`);
        html = html.replace(matches[1], `<div class="feature"><span class="feature-icon">✓</span> ${data.features[1]}</div>`);
        html = html.replace(matches[2], `<div class="feature"><span class="feature-icon">✓</span> ${data.features[2]}</div>`);
      }
    }
    if (data.cta) html = html.replace(/Scrivimi in DM/g, data.cta);
  }

  // VALIDAZIONE
  const validation = validateHtml(html, templateName);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  fs.mkdirSync(outputDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1080, height: 1920 },
    recordVideo: { dir: outputDir, size: { width: 1080, height: 1920 } }
  });

  const page = await context.newPage();
  await page.setContent(html, { waitUntil: "networkidle" });
  const videoDuration = templateName.includes("browser") ? 6500 : 5500;
  await page.waitForTimeout(videoDuration);

  await context.close();
  await browser.close();

  const files = fs.readdirSync(outputDir);
  const webmFile = files.find(f => f.endsWith(".webm"));
  const webmPath = path.join(outputDir, webmFile);

  const mp4Path = path.join(outputDir, "video.mp4");
  execSync(`ffmpeg -y -i "${webmPath}" -c:v libx264 -preset fast -crf 23 -pix_fmt yuv420p -movflags +faststart "${mp4Path}"`, { stdio: "pipe" });

  return mp4Path;
}

// ============================================
// GENERAZIONE CAROUSEL
// ============================================
async function generateCarousel(content, outputDir, carouselStyle) {
  fs.mkdirSync(outputDir, { recursive: true });
  const slides = [];
  const style = carouselStyle || CAROUSEL_STYLES[0];

  if (content.id === "processo-carousel") {
    const coverPath = path.join(outputDir, "01-cover.png");
    await generateSlide(style.cover, content.data.cover, coverPath);
    slides.push(coverPath);

    const totalSteps = content.data.steps.length;
    for (let i = 0; i < totalSteps; i++) {
      const step = content.data.steps[i];
      const stepPath = path.join(outputDir, `0${i + 2}-step${i + 1}.png`);
      await generateSlide(style.step, {
        // Per process-step.html (Style 1)
        number: step.num,
        dot1: i >= 0 ? 'active' : '',
        dot2: i >= 1 ? 'active' : '',
        dot3: i >= 2 ? 'active' : '',
        dot4: i >= 3 ? 'active' : '',
        // Per carousel-step-v2.html (Style 2)
        num: step.num,
        current: i + 1,
        total: totalSteps,
        progress: Math.round(((i + 1) / totalSteps) * 100),
        // Comuni
        title: step.title,
        description: step.desc
      }, stepPath);
      slides.push(stepPath);
    }

    const ctaPath = path.join(outputDir, `0${totalSteps + 2}-cta.png`);
    await generateSlide(style.cta, {
      title: content.data.cta.title,
      subtitle: content.data.cta.subtitle,
      footer: content.data.cta.subtitle || "Link in bio",
      cta: "Link in bio"
    }, ctaPath);
    slides.push(ctaPath);

  } else if (content.id.includes("tips")) {
    const coverPath = path.join(outputDir, "01-cover.png");
    await generateSlide(style.cover, content.data.cover, coverPath);
    slides.push(coverPath);

    for (let i = 0; i < content.data.tips.length; i++) {
      const tip = content.data.tips[i];
      const tipPath = path.join(outputDir, `0${i + 2}-tip${i + 1}.png`);
      await generateSlide("tip-slide.html", {
        num: tip.num,
        title: tip.title,
        description: tip.desc,
        current: i + 1,
        total: content.data.tips.length,
        progress: Math.round(((i + 1) / content.data.tips.length) * 100)
      }, tipPath);
      slides.push(tipPath);
    }

    const ctaPath = path.join(outputDir, `0${content.data.tips.length + 2}-cta.png`);
    await generateSlide(style.cta, {
      title: content.data.cta.title,
      subtitle: content.data.cta.subtitle,
      footer: content.data.cta.subtitle || "Link in bio",
      cta: "Link in bio"
    }, ctaPath);
    slides.push(ctaPath);
  }

  return slides;
}

// ============================================
// TELEGRAM API
// ============================================
async function sendPhotoToTelegram(photoPath, caption) {
  const form = new FormData();
  form.append("chat_id", TELEGRAM_CHAT_ID);
  form.append("photo", fs.createReadStream(photoPath));
  if (caption) form.append("caption", caption);
  const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendPhoto`, { method: "POST", body: form });
  return response.json();
}

async function sendVideoToTelegram(videoPath, caption) {
  const form = new FormData();
  form.append("chat_id", TELEGRAM_CHAT_ID);
  form.append("video", fs.createReadStream(videoPath));
  if (caption) form.append("caption", caption);
  const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendVideo`, { method: "POST", body: form });
  return response.json();
}

async function sendMediaGroupToTelegram(photoPaths, caption) {
  const form = new FormData();
  form.append("chat_id", TELEGRAM_CHAT_ID);
  const media = photoPaths.map((p, i) => ({
    type: "photo",
    media: `attach://photo${i}`,
    ...(i === 0 && caption ? { caption } : {})
  }));
  form.append("media", JSON.stringify(media));
  photoPaths.forEach((p, i) => form.append(`photo${i}`, fs.createReadStream(p)));
  const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMediaGroup`, { method: "POST", body: form });
  return response.json();
}

async function sendMessage(text) {
  const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text, parse_mode: "HTML" })
  });
  return response.json();
}

// ============================================
// MAIN
// ============================================
async function main() {
  const today = new Date().toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" });

  console.log(`\n📅 Content Scheduler - ${today}`);
  console.log("=".repeat(50));

  await sendMessage(
    `🌅 <b>Buongiorno Lorenzo!</b>\n\n` +
    `📅 Oggi è ${today}\n\n` +
    `Ecco i contenuti pronti per oggi.\n` +
    `Scegli quelli che preferisci pubblicare! 👇`
  );

  const dailyContent = getDailyContent(5);
  console.log(`\n📦 Generando ${dailyContent.length} contenuti...\n`);

  let successCount = 0;
  let errorCount = 0;

  for (let i = 0; i < dailyContent.length; i++) {
    const content = dailyContent[i];
    const contentNum = i + 1;
    const timestamp = Date.now();
    const outputDir = path.join(OUTPUT_DIR, `daily-${timestamp}-${content.id}`);

    console.log(`[${contentNum}/${dailyContent.length}] ${content.id} (${content.type})`);

    try {
      let selectedStyle = null;
      let styleName = "";

      if (content.type === "video") {
        selectedStyle = getRandomStyle(VIDEO_STYLES);
        styleName = STYLE_NAMES[selectedStyle] || selectedStyle;
      } else if (content.type === "slide") {
        selectedStyle = getRandomStyle(SLIDE_STYLES);
        styleName = STYLE_NAMES[selectedStyle] || selectedStyle;
      } else if (content.type === "carousel") {
        selectedStyle = getRandomStyle(CAROUSEL_STYLES);
        styleName = selectedStyle.cover.includes("v2") ? "Modern" : "Classic";
      }

      const postTypeEmoji = POST_TYPE_EMOJI[content.postType] || "📸";
      const headerMsg = `\n${postTypeEmoji} <b>CONTENUTO ${contentNum}/${dailyContent.length}</b>\n` +
        `📌 Tipo: <b>${content.postType.toUpperCase()}</b>\n` +
        `🎨 Stile: <i>${styleName}</i>\n` +
        `🏷️ ${content.data.badge || content.data.title || ""}\n`;

      await sendMessage(headerMsg);

      if (content.type === "video") {
        fs.mkdirSync(outputDir, { recursive: true });
        const videoPath = await generateVideo(selectedStyle, content.data, outputDir);
        await sendVideoToTelegram(videoPath, content.caption);
        console.log(`   ✅ Video (${styleName}) generato e inviato`);
        successCount++;

      } else if (content.type === "slide") {
        fs.mkdirSync(outputDir, { recursive: true });
        const slidePath = path.join(outputDir, "slide.png");
        await generateSlide(selectedStyle, content.data, slidePath);
        await sendPhotoToTelegram(slidePath, content.caption);
        console.log(`   ✅ Slide (${styleName}) generata e inviata`);
        successCount++;

      } else if (content.type === "carousel") {
        const slides = await generateCarousel(content, outputDir, selectedStyle);
        if (slides.length > 0) {
          await sendMediaGroupToTelegram(slides, content.caption);
          console.log(`   ✅ Carousel ${styleName} (${slides.length} slide) generato e inviato`);
          successCount++;
        }
      }

    } catch (error) {
      console.error(`   ❌ Errore: ${error.message}`);
      await sendMessage(`❌ <b>ERRORE</b> generando ${content.id}:\n<code>${error.message}</code>\n\n⚠️ Questo contenuto NON è stato inviato.`);
      errorCount++;
    }
  }

  const finalMsg = errorCount === 0
    ? `\n✅ <b>Generazione completata!</b>\n\n${successCount} contenuti pronti.\n\nBuona giornata! 🚀`
    : `\n⚠️ <b>Generazione completata con errori</b>\n\n✅ ${successCount} contenuti OK\n❌ ${errorCount} errori\n\nControlla i messaggi sopra per i dettagli.`;

  await sendMessage(finalMsg);

  console.log("\n" + "=".repeat(50));
  console.log(`✅ Completato! Success: ${successCount}, Errors: ${errorCount}`);
}

main().catch(async (err) => {
  console.error("Fatal error:", err);
  await sendMessage(`🚨 <b>ERRORE FATALE</b>\n\n<code>${err.message}</code>\n\nIl content scheduler ha avuto un problema critico.`);
});
