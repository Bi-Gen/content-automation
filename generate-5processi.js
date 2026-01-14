const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const FormData = require("form-data");
const fetch = require("node-fetch");

const TEMPLATES_DIR = path.join(__dirname, "templates");
const OUTPUT_DIR = path.join(__dirname, "output");

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

// COVER
const coverData = {
  title: "5 processi che puoi automatizzare subito",
  subtitle: "Smetti di perdere tempo"
};

// 5 PROCESSI (usano template problem con bullet points)
const processes = [
  {
    title: "1. Gestione email",
    bullet1: "Risposte automatiche ai clienti",
    bullet2: "Smistamento in cartelle",
    bullet3: "Follow-up programmati"
  },
  {
    title: "2. Fatturazione",
    bullet1: "Creazione automatica fatture",
    bullet2: "Invio al cliente",
    bullet3: "Reminder pagamenti"
  },
  {
    title: "3. Social media",
    bullet1: "Pianificazione post",
    bullet2: "Generazione contenuti AI",
    bullet3: "Report engagement"
  },
  {
    title: "4. Lead generation",
    bullet1: "Cattura contatti automatica",
    bullet2: "Email di benvenuto",
    bullet3: "Scoring e qualificazione"
  },
  {
    title: "5. Report e analytics",
    bullet1: "Dashboard automatiche",
    bullet2: "Report settimanali via email",
    bullet3: "Alert su KPI critici"
  }
];

// CTA
const ctaData = {
  title: "Vuoi automatizzare i tuoi processi?",
  cta: "Scrivimi in DM",
  footer: "bi-gen.it | Automazioni e AI"
};

async function generateCover(data, outputPath) {
  const templatePath = path.join(TEMPLATES_DIR, "cover.html");
  let html = fs.readFileSync(templatePath, "utf8");
  html = html.replace(/\{\{title\}\}/g, data.title);
  html = html.replace(/\{\{subtitle\}\}/g, data.subtitle);

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1080, height: 1080 });
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.screenshot({ path: outputPath, type: "png" });
  await browser.close();
  return outputPath;
}

async function generateProcess(data, outputPath) {
  const templatePath = path.join(TEMPLATES_DIR, "list-positive.html");
  let html = fs.readFileSync(templatePath, "utf8");
  html = html.replace(/\{\{title\}\}/g, data.title);
  html = html.replace(/\{\{bullet1\}\}/g, data.bullet1);
  html = html.replace(/\{\{bullet2\}\}/g, data.bullet2);
  html = html.replace(/\{\{bullet3\}\}/g, data.bullet3);

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1080, height: 1080 });
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.screenshot({ path: outputPath, type: "png" });
  await browser.close();
  return outputPath;
}

async function generateCta(data, outputPath) {
  const templatePath = path.join(TEMPLATES_DIR, "cta.html");
  let html = fs.readFileSync(templatePath, "utf8");
  html = html.replace(/\{\{title\}\}/g, data.title);
  html = html.replace(/\{\{cta\}\}/g, data.cta);
  html = html.replace(/\{\{footer\}\}/g, data.footer);

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1080, height: 1080 });
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.screenshot({ path: outputPath, type: "png" });
  await browser.close();
  return outputPath;
}

async function sendCarouselToTelegram(imagePaths, caption) {
  const form = new FormData();
  form.append("chat_id", TELEGRAM_CHAT_ID);

  const media = imagePaths.map((p, i) => ({
    type: "photo",
    media: "attach://photo" + i
  }));
  form.append("media", JSON.stringify(media));

  imagePaths.forEach((p, i) => {
    form.append("photo" + i, fs.createReadStream(p));
  });

  await fetch("https://api.telegram.org/bot" + TELEGRAM_BOT_TOKEN + "/sendMediaGroup", {
    method: "POST",
    body: form
  });

  await fetch("https://api.telegram.org/bot" + TELEGRAM_BOT_TOKEN + "/sendMessage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: caption
    })
  });

  console.log("Sent to Telegram!");
}

async function main() {
  const carouselId = "5processi-" + Date.now();
  const outputDir = path.join(OUTPUT_DIR, carouselId);
  fs.mkdirSync(outputDir, { recursive: true });

  const outputs = [];

  // 1. Cover
  console.log("Generating cover...");
  await generateCover(coverData, path.join(outputDir, "1_cover.png"));
  outputs.push(path.join(outputDir, "1_cover.png"));

  // 2-6. Processes
  for (let i = 0; i < processes.length; i++) {
    console.log("Generating process " + (i + 1) + "...");
    const outPath = path.join(outputDir, (i + 2) + "_process.png");
    await generateProcess(processes[i], outPath);
    outputs.push(outPath);
  }

  // 7. CTA
  console.log("Generating CTA...");
  await generateCta(ctaData, path.join(outputDir, "7_cta.png"));
  outputs.push(path.join(outputDir, "7_cta.png"));

  const caption = "⚡ 5 processi che puoi automatizzare SUBITO\n\n" +
    "1️⃣ Gestione email → risposte e follow-up automatici\n" +
    "2️⃣ Fatturazione → creazione e invio automatico\n" +
    "3️⃣ Social media → pianificazione e contenuti AI\n" +
    "4️⃣ Lead generation → cattura e nurturing automatico\n" +
    "5️⃣ Report → dashboard e alert automatici\n\n" +
    "Quanto tempo risparmierei se automatizzassi anche solo uno di questi?\n\n" +
    "👉 Scrivimi in DM per una consulenza gratuita\n\n" +
    "#automazione #produttivita #business #PMI #workflow #AI";

  await sendCarouselToTelegram(outputs, caption);
  console.log("Done! Generated " + outputs.length + " slides.");
}

main();
