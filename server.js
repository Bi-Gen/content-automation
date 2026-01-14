const express = require("express");
const path = require("path");
const fs = require("fs");
const { renderCarousel, renderSlide } = require("./render");
const { generateCarouselContent, BRAND } = require("./generate");

const app = express();
app.use(express.json({ limit: "10mb" }));

// Serve static frontend
app.use(express.static(path.join(__dirname, "public")));

// Serve generated images
app.use("/output", express.static(path.join(__dirname, "output")));

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "bi-gen-renderer" });
});

// Main API: Generate carousel from theme
app.post("/api/generate", async (req, res) => {
  try {
    const { theme } = req.body;
    
    if (!theme) {
      return res.status(400).json({ error: "theme is required" });
    }

    console.log("Generating carousel for theme:", theme);

    // 1. Generate content with Claude
    const content = await generateCarouselContent(theme);
    console.log("Content generated");

    // 2. Render carousel images
    const carouselId = "carousel-" + Date.now();
    const outputDir = path.join(__dirname, "output", carouselId);
    const outputs = await renderCarousel(content.carousel, outputDir);
    console.log("Images rendered:", outputs.length);

    // 3. Save caption
    const fullCaption = content.caption + "\n\n" + content.hashtags;
    fs.writeFileSync(path.join(outputDir, "caption.txt"), fullCaption);

    // 4. Send to Telegram
    const FormData = require("form-data");
    const fetch = require("node-fetch");
    
    const botToken = "7588958719:AAGd6oUtLxmam4cChzC-9DWokNy9pdYf43M";
    const chatId = "2107257420";

    // Send album
    const files = fs.readdirSync(outputDir).filter(f => f.endsWith(".png")).sort();
    const form = new FormData();
    form.append("chat_id", chatId);
    
    const media = files.map((f, i) => ({
      type: "photo",
      media: "attach://photo" + i
    }));
    form.append("media", JSON.stringify(media));
    
    files.forEach((f, i) => {
      form.append("photo" + i, fs.createReadStream(path.join(outputDir, f)));
    });

    await fetch("https://api.telegram.org/bot" + botToken + "/sendMediaGroup", {
      method: "POST",
      body: form
    });

    // Send caption
    await fetch("https://api.telegram.org/bot" + botToken + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: "📋 CAPTION:\n\n" + fullCaption
      })
    });

    console.log("Sent to Telegram");

    res.json({ 
      success: true, 
      carouselId,
      message: "Carousel generated and sent to Telegram"
    });

  } catch (error) {
    console.error("Generation error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Render full carousel (existing endpoint)
app.post("/render/carousel", async (req, res) => {
  try {
    const { carousel, caption, id } = req.body;
    
    if (!carousel) {
      return res.status(400).json({ error: "carousel data required" });
    }

    const outputDir = path.join(__dirname, "output", id || Date.now().toString());
    const outputs = await renderCarousel(carousel, outputDir);
    
    if (caption) {
      const captionPath = path.join(outputDir, "caption.txt");
      fs.writeFileSync(captionPath, caption.full || "");
    }
    
    const baseUrl = req.protocol + "://" + req.get("host");
    const urls = outputs.map(p => baseUrl + "/output/" + path.basename(path.dirname(p)) + "/" + path.basename(p));
    
    res.json({ 
      success: true, 
      slides: urls,
      count: urls.length,
      caption: caption || null
    });
  } catch (error) {
    console.error("Render error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Render single slide
app.post("/render/slide", async (req, res) => {
  try {
    const { template, data, id } = req.body;
    
    if (!template || !data) {
      return res.status(400).json({ error: "template and data required" });
    }

    const outputDir = path.join(__dirname, "output");
    const filename = (id || Date.now()) + "_" + template + ".png";
    const outputPath = path.join(outputDir, filename);
    
    await renderSlide(template, data, outputPath);
    
    const baseUrl = req.protocol + "://" + req.get("host");
    const url = baseUrl + "/output/" + filename;
    
    res.json({ success: true, url });
  } catch (error) {
    console.error("Render error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Send carousel to Telegram
app.post("/send/telegram", async (req, res) => {
  try {
    const { carouselId, botToken, chatId } = req.body;
    const outputDir = path.join(__dirname, "output", carouselId);
    
    if (!fs.existsSync(outputDir)) {
      return res.status(404).json({ error: "Carousel not found" });
    }

    const files = fs.readdirSync(outputDir).filter(f => f.endsWith(".png")).sort();
    const captionFile = path.join(outputDir, "caption.txt");
    let captionText = "";
    
    if (fs.existsSync(captionFile)) {
      captionText = fs.readFileSync(captionFile, "utf8");
    }

    const FormData = require("form-data");
    const fetch = require("node-fetch");
    
    const form = new FormData();
    form.append("chat_id", chatId);
    
    const media = files.map((f, i) => ({
      type: "photo",
      media: "attach://photo" + i
    }));
    form.append("media", JSON.stringify(media));
    
    files.forEach((f, i) => {
      form.append("photo" + i, fs.createReadStream(path.join(outputDir, f)));
    });

    const albumRes = await fetch("https://api.telegram.org/bot" + botToken + "/sendMediaGroup", {
      method: "POST",
      body: form
    });
    
    const albumData = await albumRes.json();
    
    if (captionText) {
      await fetch("https://api.telegram.org/bot" + botToken + "/sendMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: captionText
        })
      });
    }

    res.json({ success: true, telegram: albumData });
  } catch (error) {
    console.error("Telegram error:", error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, "0.0.0.0", () => {
  console.log("BI-Gen Renderer running on port " + PORT);
});

// ========== FITNEST ENDPOINTS ==========

const fitnestGenerate = require("./generate-fitnest");
const fitnestRender = require("./render-fitnest");

// Serve Fitnest frontend
app.get("/fitnest", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "fitnest.html"));
});

// Fitnest API: Generate carousel
app.post("/api/generate-fitnest", async (req, res) => {
  try {
    const { theme } = req.body;
    
    if (!theme) {
      return res.status(400).json({ error: "theme is required" });
    }

    console.log("[Fitnest] Generating carousel for theme:", theme);

    // 1. Generate content with Claude
    const content = await fitnestGenerate.generateCarouselContent(theme);
    console.log("[Fitnest] Content generated");

    // 2. Render carousel images
    const carouselId = "fitnest-" + Date.now();
    const outputDir = path.join(__dirname, "output", carouselId);
    const outputs = await fitnestRender.renderCarousel(content, outputDir);
    console.log("[Fitnest] Images rendered:", outputs.length);

    // 3. Save caption
    const fullCaption = content.caption + "\n\n" + content.hashtags;
    fs.writeFileSync(path.join(outputDir, "caption.txt"), fullCaption);

    // 4. Send to Telegram
    const FormData = require("form-data");
    const fetch = require("node-fetch");
    
    const botToken = "7588958719:AAGd6oUtLxmam4cChzC-9DWokNy9pdYf43M";
    const chatId = "2107257420";

    // Send album
    const files = fs.readdirSync(outputDir).filter(f => f.endsWith(".png")).sort();
    const form = new FormData();
    form.append("chat_id", chatId);
    
    const media = files.map((f, i) => ({
      type: "photo",
      media: "attach://photo" + i
    }));
    form.append("media", JSON.stringify(media));
    
    files.forEach((f, i) => {
      form.append("photo" + i, fs.createReadStream(path.join(outputDir, f)));
    });

    await fetch("https://api.telegram.org/bot" + botToken + "/sendMediaGroup", {
      method: "POST",
      body: form
    });

    // Send caption with Fitnest branding
    await fetch("https://api.telegram.org/bot" + botToken + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: "🏋️ FITNEST CAPTION:\n\n" + fullCaption
      })
    });

    console.log("[Fitnest] Sent to Telegram");

    res.json({ 
      success: true, 
      carouselId,
      message: "Fitnest carousel generated and sent to Telegram"
    });

  } catch (error) {
    console.error("[Fitnest] Generation error:", error);
    res.status(500).json({ error: error.message });
  }
});
