const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');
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
  const tempDir = path.join(path.dirname(outputPath), 'temp_' + Date.now());
  fs.mkdirSync(tempDir, { recursive: true });
  
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1080, height: 1920 },
    recordVideo: { dir: tempDir, size: { width: 1080, height: 1920 } }
  });
  
  const page = await context.newPage();
  
  let html = fs.readFileSync(templatePath, 'utf8');
  
  // Replace placeholders - senza prezzo
  const replacements = {
    '{{badge}}': 'AUTOMAZIONE',
    '{{title}}': 'Workflow<br>Intelligenti',
    '{{priceText}}': '',
    '{{feature1}}': 'Processi automatizzati',
    '{{feature2}}': 'AI sempre attiva',
    '{{feature3}}': 'Zero errori manuali',
    '{{cta}}': 'Scopri di più'
  };
  
  for (const [key, value] of Object.entries(replacements)) {
    html = html.replace(new RegExp(key.replace(/[{}]/g, '\$&'), 'g'), value);
  }
  
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.waitForTimeout(duration);
  
  await context.close();
  await browser.close();
  
  // Find and convert webm to mp4
  const files = fs.readdirSync(tempDir);
  const webmFile = files.find(f => f.endsWith('.webm'));
  
  if (webmFile) {
    const webmPath = path.join(tempDir, webmFile);
    const mp4Path = outputPath.replace('.webm', '.mp4');
    
    console.log('Converting to MP4...');
    try {
      execSync(`ffmpeg -y -i ${webmPath} -c:v libx264 -preset fast -crf 23 -movflags +faststart ${mp4Path}`, { stdio: 'pipe' });
      
      // Cleanup
      fs.unlinkSync(webmPath);
      fs.rmdirSync(tempDir);
      
      return mp4Path;
    } catch (e) {
      console.error('FFmpeg conversion failed:', e.message);
      // Fallback to webm
      const finalWebm = outputPath;
      fs.renameSync(webmPath, finalWebm);
      fs.rmdirSync(tempDir);
      return finalWebm;
    }
  }
  
  fs.rmdirSync(tempDir, { recursive: true });
  return null;
}

async function main() {
  console.log('Testing V2 Advanced Animations (MP4 output)...');
  
  const templates = [
    { file: 'video-anim-neural-v2.html', name: 'Neural Network V2', duration: 5500 },
    { file: 'video-anim-dataflow-v2.html', name: 'Data Flow V2', duration: 5500 },
    { file: 'video-anim-isometric-v2.html', name: '3D Isometric V2', duration: 6000 }
  ];
  
  for (const template of templates) {
    const templatePath = path.join('/var/www/bi-gen-renderer/templates', template.file);
    const outputPath = path.join('/var/www/bi-gen-renderer/output', `test-${template.file.replace('.html', '')}-${Date.now()}.webm`);
    
    console.log(`\nRendering ${template.name}...`);
    
    try {
      const videoPath = await renderVideo(templatePath, outputPath, template.duration);
      if (videoPath && fs.existsSync(videoPath)) {
        const stats = fs.statSync(videoPath);
        console.log(`Video created: ${videoPath} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
        await sendVideoToTelegram(videoPath, `🎬 ${template.name}\n\n✨ Miglioramenti:\n• Font più grande e leggibile\n• Più spazio tra elementi\n• Niente prezzi\n• Formato MP4`);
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
