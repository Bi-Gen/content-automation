const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

async function renderSlide(templateName, data, outputPath) {
  const templatePath = path.join(__dirname, "templates", `${templateName}.html`);
  let html = fs.readFileSync(templatePath, "utf8");

  // Replace placeholders
  for (const [key, value] of Object.entries(data)) {
    html = html.replace(new RegExp(`{{${key}}}`, "g"), value);
  }

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1080, height: 1080 });
  await page.setContent(html, { waitUntil: "networkidle" });
  
  // Wait for fonts to load
  await page.waitForTimeout(500);
  
  await page.screenshot({ path: outputPath, type: "png" });
  await browser.close();
  
  return outputPath;
}

async function renderCarousel(carouselData, outputDir) {
  const outputs = [];
  const timestamp = Date.now();
  
  // Ensure output directory exists
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Slide 1: Cover
  if (carouselData.cover) {
    const out = path.join(outputDir, `${timestamp}_1_cover.png`);
    await renderSlide("cover", carouselData.cover, out);
    outputs.push(out);
  }

  // Slide 2: Problem
  if (carouselData.problem) {
    const out = path.join(outputDir, `${timestamp}_2_problem.png`);
    await renderSlide("problem", carouselData.problem, out);
    outputs.push(out);
  }

  // Slide 3: Insight
  if (carouselData.insight) {
    const out = path.join(outputDir, `${timestamp}_3_insight.png`);
    await renderSlide("insight", carouselData.insight, out);
    outputs.push(out);
  }

  // Slide 4: Solution
  if (carouselData.solution) {
    const out = path.join(outputDir, `${timestamp}_4_solution.png`);
    await renderSlide("solution", carouselData.solution, out);
    outputs.push(out);
  }

  // Slide 5: Benefits
  if (carouselData.benefits) {
    const out = path.join(outputDir, `${timestamp}_5_benefits.png`);
    await renderSlide("benefits", carouselData.benefits, out);
    outputs.push(out);
  }

  // Slide 6: CTA
  if (carouselData.cta) {
    const out = path.join(outputDir, `${timestamp}_6_cta.png`);
    await renderSlide("cta", carouselData.cta, out);
    outputs.push(out);
  }

  return outputs;
}

module.exports = { renderSlide, renderCarousel };
