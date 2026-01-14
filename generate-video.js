const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const FormData = require("form-data");
const fetch = require("node-fetch");

const TEMPLATES_DIR = path.join(__dirname, "templates");
const OUTPUT_DIR = path.join(__dirname, "output");

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

async function generateVideo() {
  const templatePath = path.join(TEMPLATES_DIR, "video-promo.html");
  const html = fs.readFileSync(templatePath, "utf8");

  const videoId = "video-promo-" + Date.now();
  const outputDir = path.join(OUTPUT_DIR, videoId);
  fs.mkdirSync(outputDir, { recursive: true });
  const videoPath = path.join(outputDir, "promo.webm");

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1080, height: 1920 },
    recordVideo: {
      dir: outputDir,
      size: { width: 1080, height: 1920 }
    }
  });

  const page = await context.newPage();
  await page.setContent(html, { waitUntil: "networkidle" });

  // Wait for animations to complete (about 4 seconds)
  await page.waitForTimeout(4500);

  await context.close();
  await browser.close();

  // Get the video file (Playwright saves it with a random name)
  const files = fs.readdirSync(outputDir);
  const webmFile = files.find(f => f.endsWith(".webm"));
  const finalVideoPath = path.join(outputDir, webmFile);

  console.log("Video generated:", finalVideoPath);
  return finalVideoPath;
}

async function sendVideoToTelegram(videoPath, caption) {
  const form = new FormData();
  form.append("chat_id", TELEGRAM_CHAT_ID);
  form.append("video", fs.createReadStream(videoPath));
  if (caption) {
    form.append("caption", caption);
  }

  const response = await fetch(
    "https://api.telegram.org/bot" + TELEGRAM_BOT_TOKEN + "/sendVideo",
    { method: "POST", body: form }
  );

  const result = await response.json();
  console.log("Sent to Telegram:", result.ok ? "OK" : result.description);
  return result;
}

async function main() {
  console.log("Generating video...");
  const videoPath = await generateVideo();

  const caption = "🎬 Sito Web Professionale\n\n" +
    "A partire da 349€\n\n" +
    "✅ 3 pagine incluse\n" +
    "✅ Design moderno e responsive\n" +
    "✅ Ottimizzazione SEO base\n\n" +
    "👉 Scrivimi in DM\n\n" +
    "#sitiWeb #webDesign #business";

  console.log("Sending to Telegram...");
  await sendVideoToTelegram(videoPath, caption);
  console.log("Done!");
}

main();
