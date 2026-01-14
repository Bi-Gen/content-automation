# 🎨 Content Automation System

Sistema automatico per la generazione e pubblicazione di contenuti Instagram.

## ✨ Funzionalità

- **Generazione automatica** di slide, video e carousel per Instagram
- **Template multipli** con stili diversi (Minimal, Bold, Gradient, Neon...)
- **Rotazione automatica** degli stili grafici
- **Invio diretto a Telegram** per approvazione
- **Scheduling via cron** per pubblicazione giornaliera

## 🛠️ Tech Stack

- **Node.js** - Runtime
- **Playwright** - Rendering HTML → PNG/Video
- **FFmpeg** - Conversione video
- **Telegram Bot API** - Notifiche e invio contenuti

## 📦 Struttura

```
├── content-pool.js      # Pool di 40+ contenuti
├── content-scheduler.js # Scheduler principale
├── template-rotator.js  # Rotazione stili automatica
├── templates/           # Template HTML per grafiche
│   ├── slide-style-*.html
│   ├── video-anim-*.html
│   └── carousel-*.html
└── output/              # Contenuti generati
```

## 🚀 Come funziona

1. **Ogni mattina alle 8:00** il cron esegue lo scheduler
2. **Seleziona 5 contenuti random** dal pool (bilanciati per tipo)
3. **Genera le grafiche** usando Playwright
4. **Invia su Telegram** per revisione e pubblicazione

## 📊 Tipi di contenuto

| Tipo | Descrizione |
|------|-------------|
| **Slide** | Immagine singola 1080x1080 |
| **Video** | Reel animato 1080x1920 |
| **Carousel** | Serie di slide (cover + steps + CTA) |

## 🎯 Categorie contenuti

- Promo servizi (Siti Web, Automazioni, BI, Content)
- Tips & educativi
- Casi studio
- FAQ & obiezioni
- Statistiche & trend
- Behind the scenes

---

Sviluppato da [BI.Gen](https://bi-gen.it)
