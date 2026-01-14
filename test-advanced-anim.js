const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const FormData = require('form-data');
const fetch = require('node-fetch');

const TELEGRAM_BOT_TOKEN = '7588958719:AAGd6oUtLxmam4cChzC-9DWokNy9pdYf43M';
const TELEGRAM_CHAT_ID = '2107257420';

async function generateVideo(templateName, data, duration = 6000) {
  console.log('Generando: ' + templateName);
  
  const templatePath = path.join(__dirname, 'templates', templateName);
  let html = fs.readFileSync(templatePath, 'utf8');
  
  html = html.replace(/\{\{badge\}\}/g, data.badge);
  html = html.replace(/\{\{title\}\}/g, data.title);
  html = html.replace(/\{\{priceText\}\}/g, data.priceText);
  html = html.replace(/\{\{cta\}\}/g, data.cta);
  html = html.replace(/\{\{feature1\}\}/g, data.features[0]);
  html = html.replace(/\{\{feature2\}\}/g, data.features[1]);
  html = html.replace(/\{\{feature3\}\}/g, data.features[2]);
  
  const outputDir = path.join(__dirname, 'output');
  fs.mkdirSync(outputDir, { recursive: true });
  
  // Pulisci
  fs.readdirSync(outputDir).forEach(f => {
    if (f.endsWith('.webm')) fs.unlinkSync(path.join(outputDir, f));
  });
  
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1080, height: 1920 },
    recordVideo: { dir: outputDir, size: { width: 1080, height: 1920 } }
  });
  
  const page = await context.newPage();
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.waitForTimeout(duration);
  
  await context.close();
  await browser.close();
  
  const webmFile = fs.readdirSync(outputDir).find(f => f.endsWith('.webm'));
  if (!webmFile) throw new Error('Video non generato');
  
  const webmPath = path.join(outputDir, webmFile);
  const mp4Path = path.join(outputDir, 'test-' + templateName.replace('.html', '') + '.mp4');
  
  execSync('ffmpeg -y -i "' + webmPath + '" -c:v libx264 -preset fast -crf 23 -pix_fmt yuv420p -movflags +faststart "' + mp4Path + '"', { stdio: 'pipe' });
  fs.unlinkSync(webmPath);
  
  return mp4Path;
}

async function sendVideo(videoPath, caption) {
  const form = new FormData();
  form.append('chat_id', TELEGRAM_CHAT_ID);
  form.append('video', fs.createReadStream(videoPath));
  form.append('caption', caption);
  
  await fetch('https://api.telegram.org/bot' + TELEGRAM_BOT_TOKEN + '/sendVideo', {
    method: 'POST',
    body: form
  });
  console.log('Inviato: ' + path.basename(videoPath));
}

async function main() {
  const templates = [
    {
      file: 'video-anim-neural.html',
      name: 'Neural Network AI',
      duration: 5500,
      data: {
        badge: 'AGENTI AI',
        title: 'Intelligenza che Lavora',
        priceText: 'Agenti AI attivi 24/7',
        cta: 'Scrivimi in DM',
        features: ['Elaborazione automatica', 'Decisioni intelligenti', 'Apprendimento continuo']
      }
    },
    {
      file: 'video-anim-dataflow.html',
      name: 'Data Flow Pipeline',
      duration: 5500,
      data: {
        badge: 'AUTOMAZIONI',
        title: 'Workflow Automatici',
        priceText: 'Dati che fluiscono da soli',
        cta: 'Scrivimi in DM',
        features: ['Pipeline n8n', 'Trigger automatici', 'Zero intervento manuale']
      }
    },
    {
      file: 'video-anim-isometric.html',
      name: '3D Isometric',
      duration: 6000,
      data: {
        badge: 'BUSINESS INTELLIGENCE',
        title: 'Dati in 3D',
        priceText: 'Visualizza il tuo business',
        cta: 'Scrivimi in DM',
        features: ['Dashboard interattive', 'Analytics avanzati', 'Report automatici']
      }
    }
  ];
  
  for (const tpl of templates) {
    try {
      const videoPath = await generateVideo(tpl.file, tpl.data, tpl.duration);
      await sendVideo(videoPath, '🎬 *TEST AVANZATO* - ' + tpl.name + '\n\n✨ Animazione CSS 3D/Neural Network');
    } catch (err) {
      console.error('Errore ' + tpl.file + ':', err.message);
    }
  }
  
  console.log('Test completato!');
}

main();
