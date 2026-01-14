const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

const TEMPLATES_DIR = path.join(__dirname, "templates-fitnest");

async function renderSlide(templateName, data, outputPath) {
  const templatePath = path.join(TEMPLATES_DIR, templateName + ".html");
  
  if (!fs.existsSync(templatePath)) {
    throw new Error("Template not found: " + templateName);
  }

  let html = fs.readFileSync(templatePath, "utf8");
  
  // Replace all placeholders
  for (const [key, value] of Object.entries(data)) {
    const regex = new RegExp("\{\{" + key + "\}\}", "g");
    html = html.replace(regex, value || "");
  }

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1080, height: 1080 });
  await page.setContent(html, { waitUntil: "networkidle" });
  
  const outputDir = path.dirname(outputPath);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  await page.screenshot({ path: outputPath, type: "png" });
  await browser.close();

  return outputPath;
}

async function renderCarousel(carouselData, outputDir) {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputs = [];
  const slides = carouselData.slides || carouselData;

  // 1. Cover - template uses: title, subtitle
  if (slides.cover) {
    const data = {
      title: slides.cover.hook || slides.cover.title || "",
      subtitle: slides.cover.subtitle || ""
    };
    const out = await renderSlide("cover", data, path.join(outputDir, "1-cover.png"));
    outputs.push(out);
  }

  // 2. Problem - template uses: bullet1, bullet2, bullet3
  if (slides.problem) {
    const points = slides.problem.points || [];
    const data = {
      title: slides.problem.title || "Il Problema",
      bullet1: points[0] || "",
      bullet2: points[1] || "",
      bullet3: points[2] || ""
    };
    const out = await renderSlide("problem", data, path.join(outputDir, "2-problem.png"));
    outputs.push(out);
  }

  // 3. Insight - template uses: question, highlight
  if (slides.insight) {
    const data = {
      question: slides.insight.stat || slides.insight.title || "",
      highlight: slides.insight.description || ""
    };
    const out = await renderSlide("insight", data, path.join(outputDir, "3-insight.png"));
    outputs.push(out);
  }

  // 4. Solution - template uses: item1, item2, item3
  if (slides.solution) {
    const points = slides.solution.points || [];
    const data = {
      item1: points[0] || "",
      item2: points[1] || "",
      item3: points[2] || ""
    };
    const out = await renderSlide("solution", data, path.join(outputDir, "4-solution.png"));
    outputs.push(out);
  }

  // 5. Benefits - template uses: benefit1, benefit2, benefit3, benefit4
  if (slides.benefits) {
    const points = slides.benefits.points || [];
    const data = {
      benefit1: points[0] || "",
      benefit2: points[1] || "",
      benefit3: points[2] || "",
      benefit4: points[3] || ""
    };
    const out = await renderSlide("benefits", data, path.join(outputDir, "5-benefits.png"));
    outputs.push(out);
  }

  // 6. CTA - template uses: badge, title, highlight, subtitle, cta
  if (slides.cta) {
    const data = {
      badge: slides.cta.badge || "",
      title: slides.cta.title || "",
      highlight: slides.cta.highlight || "",
      subtitle: slides.cta.subtitle || "",
      cta: slides.cta.cta || ""
    };
    const out = await renderSlide("cta", data, path.join(outputDir, "6-cta.png"));
    outputs.push(out);
  }

  return outputs;
}

module.exports = { renderSlide, renderCarousel };
