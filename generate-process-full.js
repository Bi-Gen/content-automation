const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const FormData = require("form-data");
const fetch = require("node-fetch");

const TEMPLATES_DIR = path.join(__dirname, "templates");
const OUTPUT_DIR = path.join(__dirname, "output");

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

// SLIDE 1: COVER
const coverData = {
  title: "Come trasformo le tue idee in soluzioni",
  subtitle: "Il mio metodo in 4 step"
};

// SLIDE 2-5: STEPS
const steps = [
  {
    number: "01",
    title: "Ascolto",
    description: "Capisco il tuo business, i tuoi obiettivi e le sfide che affronti ogni giorno.",
    dot1: "active", dot2: "", dot3: "", dot4: ""
  },
  {
    number: "02",
    title: "Analizzo",
    description: "Mappo i tuoi processi e identifico dove l'automazione può fare la differenza.",
    dot1: "", dot2: "active", dot3: "", dot4: ""
  },
  {
    number: "03",
    title: "Costruisco",
    description: "Sviluppo la soluzione su misura, con feedback continuo ad ogni step.",
    dot1: "", dot2: "", dot3: "active", dot4: ""
  },
  {
    number: "04",
    title: "Ottimizzo",
    description: "Monitoro i risultati e miglioro continuamente per massimizzare il valore.",
    dot1: "", dot2: "", dot3: "", dot4: "active"
  }
];

// SLIDE 6: CTA
const ctaData = {
  title: "Pronto a ottimizzare il tuo business?",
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

async function generateStep(data, outputPath) {
  const templatePath = path.join(TEMPLATES_DIR, "process-step.html");
  let html = fs.readFileSync(templatePath, "utf8");

  html = html.replace(/\{\{number\}\}/g, data.number);
  html = html.replace(/\{\{title\}\}/g, data.title);
  html = html.replace(/\{\{description\}\}/g, data.description);
  html = html.replace(/\{\{dot1\}\}/g, data.dot1);
  html = html.replace(/\{\{dot2\}\}/g, data.dot2);
  html = html.replace(/\{\{dot3\}\}/g, data.dot3);
  html = html.replace(/\{\{dot4\}\}/g, data.dot4);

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
  const carouselId = "process-full-" + Date.now();
  const outputDir = path.join(OUTPUT_DIR, carouselId);
  fs.mkdirSync(outputDir, { recursive: true });

  const outputs = [];

  // 1. Cover
  console.log("Generating cover...");
  const coverPath = path.join(outputDir, "1_cover.png");
  await generateCover(coverData, coverPath);
  outputs.push(coverPath);

  // 2-5. Steps
  for (let i = 0; i < steps.length; i++) {
    console.log("Generating step " + (i + 1) + "...");
    const stepPath = path.join(outputDir, (i + 2) + "_step.png");
    await generateStep(steps[i], stepPath);
    outputs.push(stepPath);
  }

  // 6. CTA
  console.log("Generating CTA...");
  const ctaPath = path.join(outputDir, "6_cta.png");
  await generateCta(ctaData, ctaPath);
  outputs.push(ctaPath);

  const caption = "🎯 Come trasformo le tue idee in soluzioni\n\n" +
    "Il mio metodo in 4 step:\n\n" +
    "01. ASCOLTO → Capisco il tuo business\n" +
    "02. ANALIZZO → Mappo i processi\n" +
    "03. COSTRUISCO → Sviluppo la soluzione\n" +
    "04. OTTIMIZZO → Miglioro nel tempo\n\n" +
    "Ogni progetto parte dalle tue esigenze reali.\n" +
    "Non vendo tecnologia, risolvo problemi. 💡\n\n" +
    "👉 Scrivimi in DM per una consulenza gratuita\n\n" +
    "#automazione #AI #business #metodo #consulenza #PMI #workflow";

  await sendCarouselToTelegram(outputs, caption);
  console.log("Done! Generated " + outputs.length + " slides.");
}

main();
