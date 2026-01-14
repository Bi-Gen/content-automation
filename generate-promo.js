const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const FormData = require("form-data");
const fetch = require("node-fetch");

const TEMPLATES_DIR = path.join(__dirname, "templates");
const OUTPUT_DIR = path.join(__dirname, "output");

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

async function generatePromoSlide(data) {
  const templatePath = path.join(TEMPLATES_DIR, "promo-service.html");
  let html = fs.readFileSync(templatePath, "utf8");

  // Replace placeholders
  html = html.replace(/\{\{badge\}\}/g, data.badge);
  html = html.replace(/\{\{title\}\}/g, data.title);
  html = html.replace(/\{\{price\}\}/g, data.price);
  html = html.replace(/\{\{feature1\}\}/g, data.feature1);
  html = html.replace(/\{\{feature2\}\}/g, data.feature2);
  html = html.replace(/\{\{feature3\}\}/g, data.feature3);
  html = html.replace(/\{\{cta\}\}/g, data.cta);

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1080, height: 1080 });
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);

  const promoId = "promo-" + Date.now();
  const outputDir = path.join(OUTPUT_DIR, promoId);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  const outputPath = path.join(outputDir, "promo.png");

  await page.screenshot({ path: outputPath, type: "png" });
  await browser.close();

  console.log("Promo slide generated:", outputPath);
  return { outputPath, promoId };
}

async function sendToTelegram(imagePath, caption) {
  const form = new FormData();
  form.append("chat_id", TELEGRAM_CHAT_ID);
  form.append("photo", fs.createReadStream(imagePath));
  if (caption) {
    form.append("caption", caption);
  }

  const response = await fetch(
    "https://api.telegram.org/bot" + TELEGRAM_BOT_TOKEN + "/sendPhoto",
    { method: "POST", body: form }
  );

  const result = await response.json();
  console.log("Sent to Telegram:", result.ok ? "OK" : result.description);
  return result;
}

async function main() {
  const promoData = {
    badge: "NUOVO SERVIZIO",
    title: "Sito Web Professionale",
    price: "349",
    feature1: "3 pagine incluse",
    feature2: "Design moderno e responsive",
    feature3: "Ottimizzazione SEO base",
    cta: "Scrivimi in DM"
  };

  const caption = "🚀 NUOVO SERVIZIO: Sito Web Professionale\n\n" +
    "A partire da soli 349€ ottieni:\n" +
    "✅ 3 pagine personalizzate\n" +
    "✅ Design moderno e responsive\n" +
    "✅ Ottimizzazione SEO base\n\n" +
    "📩 Contattaci per un preventivo gratuito!\n\n" +
    "#sitiWeb #webDesign #PMI #business #biGen";

  try {
    const { outputPath } = await generatePromoSlide(promoData);
    await sendToTelegram(outputPath, caption);
    console.log("Done!");
  } catch (error) {
    console.error("Error:", error);
  }
}

main();
