const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const FormData = require("form-data");
const fetch = require("node-fetch");

const TEMPLATES_DIR = path.join(__dirname, "templates");
const OUTPUT_DIR = path.join(__dirname, "output");

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

async function generatePromoSlide(data, outputPath) {
  const templatePath = path.join(TEMPLATES_DIR, "promo-service.html");
  let html = fs.readFileSync(templatePath, "utf8");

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
  await page.screenshot({ path: outputPath, type: "png" });
  await browser.close();
  return outputPath;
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
    badge: "SERVIZIO TOP",
    title: "Automazioni & AI",
    price: "499",
    feature1: "Workflow automatici con n8n",
    feature2: "Agenti AI personalizzati",
    feature3: "Integrazioni intelligenti",
    cta: "Scrivimi in DM"
  };

  const caption = "🤖 AUTOMAZIONI & AI\n\n" +
    "Fai lavorare l'AI al posto tuo.\n\n" +
    "A partire da 499€ ottieni:\n" +
    "✅ Workflow automatici con n8n\n" +
    "✅ Agenti AI personalizzati\n" +
    "✅ Integrazioni intelligenti\n\n" +
    "Risparmia 20+ ore a settimana automatizzando i task ripetitivi.\n\n" +
    "👉 Scrivimi in DM per saperne di più\n\n" +
    "#automazione #AI #n8n #workflow #business #PMI";

  const promoId = "promo-automazioni-" + Date.now();
  const outputDir = path.join(OUTPUT_DIR, promoId);
  fs.mkdirSync(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, "promo.png");

  await generatePromoSlide(promoData, outputPath);
  await sendToTelegram(outputPath, caption);
  console.log("Done!");
}

main();
