const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const FormData = require("form-data");
const fetch = require("node-fetch");
const { execSync } = require("child_process");

const TEMPLATES_DIR = path.join(__dirname, "templates");
const OUTPUT_DIR = path.join(__dirname, "output");

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

async function generateVideo() {
  const templatePath = path.join(TEMPLATES_DIR, "video-promo-v2.html");
  const html = fs.readFileSync(templatePath, "utf8");

  const videoId = "video-promo-v2-" + Date.now();
  const outputDir = path.join(OUTPUT_DIR, videoId);
  fs.mkdirSync(outputDir, { recursive: true });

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

  // Wait for all animations to complete
  await page.waitForTimeout(5500);

  await context.close();
  await browser.close();

  // Get the webm video file
  const files = fs.readdirSync(outputDir);
  const webmFile = files.find(f => f.endsWith(".webm"));
  const webmPath = path.join(outputDir, webmFile);

  // Convert WebM to MP4 using ffmpeg (Instagram compatible)
  const mp4Path = path.join(outputDir, "video.mp4");
  console.log("Converting to MP4...");
  execSync(`ffmpeg -y -i "${webmPath}" -c:v libx264 -preset fast -crf 23 -pix_fmt yuv420p -movflags +faststart "${mp4Path}"`, {
    stdio: "inherit"
  });

  console.log("Video generated:", mp4Path);
  return mp4Path;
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
  console.log("Generating video v2...");
  const videoPath = await generateVideo();

  const caption = "🚀 Sito Web Professionale a partire da 349€\n\n" +
    "✅ 3 pagine incluse\n" +
    "✅ Design moderno e responsive\n" +
    "✅ Ottimizzazione SEO base\n\n" +
    "Il tuo business merita una presenza online professionale.\n\n" +
    "💬 Scrivi \"INFO\" nei commenti per ricevere tutti i dettagli!\n\n" +
    "👉 Oppure scrivimi in DM o clicca il link in bio\n\n" +
    "#sitiWeb #webDesign #business #PMI #digitalizzazione";

  console.log("Sending to Telegram...");
  await sendVideoToTelegram(videoPath, caption);
  console.log("Done!");
}

main();
