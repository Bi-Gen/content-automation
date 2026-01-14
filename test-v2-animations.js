const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const FormData = require('form-data');

const TELEGRAM_BOT_TOKEN = '7588958719:AAGd6oUtLxmam4cChzC-9DWokNy9pdYf43M';
const TELEGRAM_CHAT_ID = '2107257420';

async function sendVideoToTelegram(videoPath, caption) {
  const form = new FormData();
  form.append('chat_id', TELEGRAM_CHAT_ID);
  form.append('video', fs.createReadStream(videoPath));
  form.append('caption', caption);
  
  return new Promise((resolve, reject) => {
    form.submit(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendVideo`,
      (err, res) => {
        if (err) {
          console.error(`Failed to send video: ${err.message}`);
          reject(err);
          return;
        }
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          const result = JSON.parse(data);
          if (result.ok) {
            console.log(`Video sent successfully!`);
            resolve(result);
          } else {
            console.error(`Telegram error: ${result.description}`);
            reject(new Error(result.description));
          }
        });
      }
    );
  });
}

async function renderVideo(templatePath, outputPath, duration = 7000) {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1080, height: 1920 },
    recordVideo: { dir: path.dirname(outputPath), size: { width: 1080, height: 1920 } }
  });
  
  const page = await context.newPage();
  
  let html = fs.readFileSync(templatePath, 'utf8');
  
  // Replace placeholders
  const replacements = {
    '{{badge}}': 'AUTOMAZIONE',
    '{{title}}': 'Workflow<br>Intelligenti',
    '{{priceText}}': 'Da €297/mese',
    '{{feature1}}': 'Processi automatizzati',
    '{{feature2}}': 'AI sempre attiva',
    '{{feature3}}': 'Zero errori manuali',
    '{{cta}}': 'Scopri di più'
  };
  
  for (const [key, value] of Object.entries(replacements)) {
    html = html.replace(new RegExp(key.replace(/[{}]/g, '$&'), 'g'), value);
  }
  
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.waitForTimeout(duration);
  
  await context.close();
  await browser.close();
  
  // Find the recorded video
  const files = fs.readdirSync(path.dirname(outputPath));
  const videoFile = files.find(f => f.endsWith('.webm'));
  if (videoFile) {
    const oldPath = path.join(path.dirname(outputPath), videoFile);
    fs.renameSync(oldPath, outputPath);
    return true;
  }
  return false;
}

async function main() {
  console.log('Testing V2 Advanced Animations...');
  
  const templates = [
    { file: 'video-anim-neural-v2.html', name: 'Neural Network V2', duration: 6500 },
    { file: 'video-anim-dataflow-v2.html', name: 'Data Flow V2', duration: 6500 },
    { file: 'video-anim-isometric-v2.html', name: '3D Isometric V2', duration: 7000 }
  ];
  
  for (const template of templates) {
    const templatePath = path.join('/var/www/bi-gen-renderer/templates', template.file);
    const outputPath = path.join('/var/www/bi-gen-renderer/output', `test-${template.file.replace('.html', '')}-${Date.now()}.webm`);
    
    console.log(`\nRendering ${template.name}...`);
    
    try {
      const success = await renderVideo(templatePath, outputPath, template.duration);
      if (success && fs.existsSync(outputPath)) {
        const stats = fs.statSync(outputPath);
        console.log(`Video created: ${outputPath} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
        await sendVideoToTelegram(outputPath, `🎬 Test: ${template.name}\n\nAnimazione CSS avanzata migliorata con:\n• Più elementi e dettagli\n• Animazioni più dinamiche\n• Effetti speciali (glow, glitch, blur)`);
      } else {
        console.log('Video not created');
      }
    } catch (error) {
      console.error(`Error: ${error.message}`);
    }
  }
  
  console.log('\nAll V2 tests completed!');
}

main();
