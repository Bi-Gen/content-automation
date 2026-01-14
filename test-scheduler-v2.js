const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');
const FormData = require('form-data');

const TELEGRAM_BOT_TOKEN = '7588958719:AAGd6oUtLxmam4cChzC-9DWokNy9pdYf43M';
const TELEGRAM_CHAT_ID = '2107257420';

// Simula un contenuto dal pool
const testContent = {
  badge: 'AUTOMAZIONE',
  title: 'Workflow<br>Intelligenti',
  feature1: 'Risparmia 20+ ore/settimana',
  feature2: 'Zero errori manuali',
  feature3: 'AI sempre attiva 24/7',
  cta: 'Scrivimi in DM'
};

const V2_TEMPLATES = [
  'video-anim-neural-v2.html',
  'video-anim-dataflow-v2.html', 
  'video-anim-isometric-v2.html'
];

async function sendVideoToTelegram(videoPath, caption) {
  const form = new FormData();
  form.append('chat_id', TELEGRAM_CHAT_ID);
  form.append('video', fs.createReadStream(videoPath));
  form.append('caption', caption);
  
  return new Promise((resolve, reject) => {
    form.submit(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendVideo`,
      (err, res) => {
        if (err) { reject(err); return; }
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          const result = JSON.parse(data);
          if (result.ok) {
            console.log('Video sent!');
            resolve(result);
          } else {
            reject(new Error(result.description));
          }
        });
      }
    );
  });
}

async function renderVideo(templateFile) {
  const templatePath = path.join('/var/www/bi-gen-renderer/templates', templateFile);
  const tempDir = path.join('/var/www/bi-gen-renderer/output', 'temp_' + Date.now());
  fs.mkdirSync(tempDir, { recursive: true });
  
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1080, height: 1920 },
    recordVideo: { dir: tempDir, size: { width: 1080, height: 1920 } }
  });
  
  const page = await context.newPage();
  
  let html = fs.readFileSync(templatePath, 'utf8');
  
  // Replace all placeholders
  html = html.replace(/\{\{badge\}\}/g, testContent.badge);
  html = html.replace(/\{\{title\}\}/g, testContent.title);
  html = html.replace(/\{\{feature1\}\}/g, testContent.feature1);
  html = html.replace(/\{\{feature2\}\}/g, testContent.feature2);
  html = html.replace(/\{\{feature3\}\}/g, testContent.feature3);
  html = html.replace(/\{\{cta\}\}/g, testContent.cta);
  html = html.replace(/\{\{priceText\}\}/g, '');
  
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.waitForTimeout(6000);
  
  await context.close();
  await browser.close();
  
  // Convert to MP4
  const files = fs.readdirSync(tempDir);
  const webmFile = files.find(f => f.endsWith('.webm'));
  
  if (webmFile) {
    const webmPath = path.join(tempDir, webmFile);
    const mp4Path = path.join('/var/www/bi-gen-renderer/output', `scheduler-test-${templateFile.replace('.html', '')}-${Date.now()}.mp4`);
    
    execSync(`ffmpeg -y -i ${webmPath} -c:v libx264 -preset fast -crf 23 -movflags +faststart ${mp4Path}`, { stdio: 'pipe' });
    
    fs.unlinkSync(webmPath);
    fs.rmdirSync(tempDir);
    
    return mp4Path;
  }
  return null;
}

async function main() {
  console.log('Testing V2 Templates with Scheduler Content...');
  
  // Test con un template random dei V2
  const randomTemplate = V2_TEMPLATES[Math.floor(Math.random() * V2_TEMPLATES.length)];
  console.log(`Selected template: ${randomTemplate}`);
  
  const videoPath = await renderVideo(randomTemplate);
  
  if (videoPath && fs.existsSync(videoPath)) {
    const stats = fs.statSync(videoPath);
    console.log(`Video: ${videoPath} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
    
    const styleName = {
      'video-anim-neural-v2.html': 'Neural Network AI',
      'video-anim-dataflow-v2.html': 'Data Flow Pipeline',
      'video-anim-isometric-v2.html': '3D Isometric'
    }[randomTemplate];
    
    await sendVideoToTelegram(videoPath, `📅 Test Content Scheduler V2\n\n🎨 Stile: ${styleName}\n\n✅ Risparmia 20+ ore/settimana\n✅ Zero errori manuali\n✅ AI sempre attiva 24/7\n\n#automazione #AI #business`);
  }
  
  console.log('Done!');
}

main().catch(console.error);
