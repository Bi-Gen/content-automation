// Pool di contenuti per la generazione automatica giornaliera
// ============================================
// REGOLE DI GENERAZIONE:
// 1. CTA nelle grafiche: "Scrivimi in DM" o "Link in bio"
// 2. Caption SEMPRE con:
//    - Invito a commentare: 💬 Scrivi "[KEYWORD]" nei commenti!
//    - Alternativa: 👉 Oppure scrivimi in DM o clicca il link in bio
// 3. Hashtag pertinenti a fine caption
// ============================================

const VIDEO_STYLES = [
  "video-anim-neural-v2.html",
  "video-anim-dataflow-v2.html",
  "video-anim-isometric-v2.html",
  "video-anim-email.html",
  "video-anim-automation.html",
  "video-anim-dashboard.html",
  "video-anim-browser.html",
  "video-promo-v2.html",
  "video-style-minimal.html",
  "video-style-bold.html",
  "video-style-neon.html"
];

const SLIDE_STYLES = [
  "promo-service.html",
  "slide-style-gradient.html",
  "slide-style-minimal.html",
  "slide-style-bold.html"
];

const CAROUSEL_STYLES = [
  { cover: "cover.html", step: "process-step.html", cta: "cta.html" },
  { cover: "carousel-cover-v2.html", step: "carousel-step-v2.html", cta: "carousel-cta-v2.html" }
];

function getRandomStyle(styles) {
  return styles[Math.floor(Math.random() * styles.length)];
}

// Template per la CTA finale nelle caption
const CAPTION_CTA = `
💬 Scrivi "{{keyword}}" nei commenti per ricevere tutti i dettagli!

👉 Oppure scrivimi in DM o clicca il link in bio`;

const CONTENT_POOL = [
  // ============================================
  // PROMO SITO WEB
  // ============================================
  {
    id: "promo-sitoweb-video",
    type: "video",
    postType: "reel",
    template: "video-promo-v2.html",
    data: {
      badge: "NUOVO SERVIZIO",
      title: "Sito Web Professionale",
      priceText: "a partire da 349€",
      features: ["3 pagine incluse", "Design moderno e responsive", "Ottimizzazione SEO base"],
      cta: "Scrivimi in DM"
    },
    caption: `🚀 Sito Web Professionale a partire da 349€

✅ 3 pagine incluse
✅ Design moderno e responsive
✅ Ottimizzazione SEO base

Il tuo business merita una presenza online professionale.

💬 Scrivi "SITO" nei commenti per ricevere tutti i dettagli!

👉 Oppure scrivimi in DM o clicca il link in bio

#sitiWeb #webDesign #business #PMI #digitalizzazione`
  },
  {
    id: "promo-sitoweb-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "SERVIZIO",
      title: "Sito Web Professionale",
      priceText: "a partire da 349€",
      features: ["3 pagine incluse", "Design responsive", "SEO base inclusa"],
      cta: "Scrivimi in DM"
    },
    caption: `🌐 Il tuo business ha bisogno di un sito web professionale?

A partire da soli 349€ puoi avere:
✅ 3 pagine personalizzate
✅ Design moderno e responsive
✅ Ottimizzazione SEO base

💬 Scrivi "SITO" nei commenti per ricevere info!

👉 Oppure scrivimi in DM o clicca il link in bio

#sitoWeb #webDesign #PMI #business #presenzaOnline`
  },

  // ============================================
  // PROMO AUTOMAZIONI
  // ============================================
  {
    id: "promo-automazioni-video",
    type: "video",
    postType: "reel",
    template: "video-promo-v2.html",
    data: {
      badge: "AUTOMAZIONI",
      title: "Automatizza il tuo Business",
      priceText: "Risparmia 20h a settimana",
      features: ["Workflow con n8n", "Agenti AI 24/7", "Integrazioni smart"],
      cta: "Scrivimi in DM"
    },
    caption: `🤖 Quanto tempo perdi ogni giorno in task ripetitivi?

Con le automazioni AI puoi:
✅ Liberare fino a 20 ore a settimana
✅ Avere agenti che lavorano 24/7
✅ Integrare tutti i tuoi strumenti

💬 Scrivi "AUTOMAZIONE" nei commenti per saperne di più!

👉 Oppure scrivimi in DM o clicca il link in bio

#automazioni #AI #business #produttività #n8n`
  },
  {
    id: "promo-automazioni-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "AUTOMAZIONI & AI",
      title: "Libera il tuo Tempo",
      priceText: "Risparmia 20h/settimana",
      features: ["Workflow automatici", "Agenti AI attivi 24/7", "Integrazioni smart"],
      cta: "Scrivimi in DM"
    },
    caption: `⚡ Automatizza i processi ripetitivi del tuo business

Non serve essere tecnici per avere:
✅ Email che si inviano da sole
✅ Report automatici ogni mattina
✅ CRM sempre aggiornato

💬 Scrivi "AUTO" nei commenti per info!

👉 Oppure scrivimi in DM o clicca il link in bio

#automazioni #businessAutomation #AI #produttività`
  },

  // ============================================
  // PROMO BUSINESS INTELLIGENCE
  // ============================================
  {
    id: "promo-bi-video",
    type: "video",
    postType: "reel",
    template: "video-promo-v2.html",
    data: {
      badge: "ANALYTICS",
      title: "Business Intelligence",
      priceText: "Decisioni Data-Driven",
      features: ["Dashboard interattive", "Dati in tempo reale", "KPI sempre visibili"],
      cta: "Scrivimi in DM"
    },
    caption: `📊 Prendi decisioni basate sui DATI, non sulle sensazioni

Con la Business Intelligence puoi:
✅ Vedere tutti i KPI in una dashboard
✅ Monitorare le performance in tempo reale
✅ Identificare trend e opportunità

💬 Scrivi "DASHBOARD" nei commenti per una demo!

👉 Oppure scrivimi in DM o clicca il link in bio

#businessIntelligence #analytics #datadriven #KPI`
  },
  {
    id: "promo-bi-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "BUSINESS INTELLIGENCE",
      title: "Dati che Parlano",
      priceText: "I tuoi KPI a colpo d'occhio",
      features: ["Dashboard interattive", "KPI in tempo reale", "Report automatici"],
      cta: "Scrivimi in DM"
    },
    caption: `📈 I tuoi dati hanno storie da raccontare

Dashboard personalizzate che mostrano:
✅ Vendite e fatturato
✅ Performance del team
✅ Trend e previsioni

💬 Scrivi "DATI" nei commenti per info!

👉 Oppure scrivimi in DM o clicca il link in bio

#businessIntelligence #dashboard #analytics #dati`
  },

  // ============================================
  // PROMO CONTENT AUTOMATION
  // ============================================
  {
    id: "promo-content-video",
    type: "video",
    postType: "reel",
    template: "video-promo-v2.html",
    data: {
      badge: "CONTENT",
      title: "Content Automation",
      priceText: "Social sempre attivi",
      features: ["Post generati automaticamente", "Scheduling intelligente", "Multi-piattaforma"],
      cta: "Scrivimi in DM"
    },
    caption: `📱 I tuoi social sempre attivi, senza stress

Content Automation significa:
✅ Contenuti generati automaticamente
✅ Pubblicazione programmata
✅ Presenza costante sui social

💬 Scrivi "CONTENT" nei commenti per saperne di più!

👉 Oppure scrivimi in DM o clicca il link in bio

#contentAutomation #socialMedia #marketing #automazione`
  },
  {
    id: "promo-content-slide",
    type: "slide",
    postType: "story",
    template: "promo-service.html",
    data: {
      badge: "CONTENT AUTOMATION",
      title: "Social Sempre Attivi",
      priceText: "Mai più senza contenuti",
      features: ["Generazione automatica", "Multi-piattaforma", "Scheduling smart"],
      cta: "Scrivimi in DM"
    },
    caption: `🚀 Mai più "non ho tempo per i social"

Con la Content Automation:
✅ I post si generano da soli
✅ Si pubblicano all'orario giusto
✅ Tu approvi con un click

💬 Scrivi "SOCIAL" nei commenti!

👉 Oppure scrivimi in DM o clicca il link in bio

#contentMarketing #socialMedia #automazione #business`
  },

  // ============================================
  // PROCESSO - COME LAVORO
  // ============================================
  {
    id: "processo-carousel",
    type: "carousel",
    postType: "carousel",
    template: "process-carousel",
    slides: ["cover", "step1", "step2", "step3", "step4", "cta"],
    data: {
      cover: { title: "Come Lavoro", subtitle: "4 step per trasformare il tuo business" },
      steps: [
        { num: "01", title: "Ascolto", desc: "Capisco il tuo business e i tuoi obiettivi" },
        { num: "02", title: "Analizzo", desc: "Mappo i processi e identifico le opportunità" },
        { num: "03", title: "Costruisco", desc: "Sviluppo la soluzione con feedback continuo" },
        { num: "04", title: "Ottimizzo", desc: "Monitoro e miglioro nel tempo" }
      ],
      cta: { title: "Iniziamo?", subtitle: "Prenota una call gratuita" }
    },
    caption: `🎯 Il mio metodo in 4 step

1️⃣ ASCOLTO - Capisco davvero il tuo business
2️⃣ ANALIZZO - Trovo le opportunità di miglioramento
3️⃣ COSTRUISCO - Creo la soluzione su misura
4️⃣ OTTIMIZZO - Miglioro continuamente

💬 Scrivi "METODO" nei commenti per approfondire!

👉 Oppure scrivimi in DM o clicca il link in bio

#consulenza #business #metodo #processo`
  },

  // ============================================
  // VALORE - TEMPO
  // ============================================
  {
    id: "valore-tempo-video",
    type: "video",
    postType: "reel",
    template: "video-promo-v2.html",
    data: {
      badge: "RISPARMIA",
      title: "Libera 20 Ore a Settimana",
      priceText: "Il tuo tempo vale",
      features: ["Elimina task ripetitivi", "Automatizza i processi", "Focus su ciò che conta"],
      cta: "Scrivimi in DM"
    },
    caption: `⏰ 20 ore a settimana.

È il tempo medio che i miei clienti risparmiano dopo aver automatizzato i processi ripetitivi.

20 ore in più per:
✅ Strategia e crescita
✅ Clienti e relazioni
✅ Vita personale

💬 Scrivi "TEMPO" nei commenti per sapere come!

👉 Oppure scrivimi in DM o clicca il link in bio

#produttività #timeManagement #automazione #business`
  },
  {
    id: "valore-ai247-slide",
    type: "slide",
    postType: "story",
    template: "promo-service.html",
    data: {
      badge: "AI AGENTS",
      title: "AI che Lavora 24/7",
      priceText: "Sempre attiva per te",
      features: ["Non dorme mai", "Zero errori umani", "Scalabilità infinita"],
      cta: "Scrivimi in DM"
    },
    caption: `🤖 Mentre dormi, l'AI lavora per te

I miei agenti AI:
✅ Rispondono ai clienti
✅ Processano ordini
✅ Aggiornano database

💬 Scrivi "AI" nei commenti per info!

👉 Oppure scrivimi in DM o clicca il link in bio

#AI #artificialIntelligence #automation #futureOfWork`
  },
  {
    id: "valore-dati-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "DATA-DRIVEN",
      title: "Decidi con i Dati",
      priceText: "Zero guesswork",
      features: ["KPI sempre visibili", "Trend identificati", "Previsioni accurate"],
      cta: "Scrivimi in DM"
    },
    caption: `📊 "Mi sembra che..." vs "I dati mostrano che..."

Quale frase usi di più nelle tue decisioni?

Con la Business Intelligence:
✅ Vedi i numeri reali
✅ Identifichi i trend
✅ Prevedi il futuro

💬 Scrivi "NUMERI" nei commenti!

👉 Oppure scrivimi in DM o clicca il link in bio

#datadriven #businessIntelligence #decisioni #analytics`
  },

  // ============================================
  // CTA - CALL GRATUITA
  // ============================================
  {
    id: "cta-call-video",
    type: "video",
    postType: "story",
    template: "video-promo-v2.html",
    data: {
      badge: "GRATUITO",
      title: "Prenota una Call",
      priceText: "30 minuti che cambiano tutto",
      features: ["Analisi del tuo business", "Opportunità di automazione", "Zero impegno"],
      cta: "Scrivimi in DM"
    },
    caption: `📞 30 minuti che possono cambiare il tuo business

Nella call gratuita:
✅ Analizziamo insieme i tuoi processi
✅ Identifico le opportunità di automazione
✅ Ti mostro cosa è possibile fare

💬 Scrivi "CALL" nei commenti per prenotare!

👉 Oppure scrivimi in DM o clicca il link in bio

#consulenzaGratuita #business #automazione #call`
  },
  {
    id: "cta-call-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "CALL GRATUITA",
      title: "Parliamo del tuo Business",
      priceText: "30 min senza impegno",
      features: ["Analisi processi", "Opportunità concrete", "Preventivo su misura"],
      cta: "Scrivimi in DM"
    },
    caption: `💡 Hai 30 minuti?

In una call gratuita posso:
✅ Capire le tue esigenze
✅ Identificare cosa automatizzare
✅ Mostrarti soluzioni concrete

💬 Scrivi "CALL" nei commenti per prenotare!

👉 Oppure scrivimi in DM o clicca il link in bio

#business #consulenza #call #automazione`
  },

  // ============================================
  // TIPS - EDUCATIVI
  // ============================================
  {
    id: "tips-3processi-carousel",
    type: "carousel",
    postType: "carousel",
    template: "tips-carousel",
    slides: ["cover", "tip1", "tip2", "tip3", "cta"],
    data: {
      cover: { title: "3 Processi da Automatizzare Subito", subtitle: "Inizia a risparmiare tempo oggi" },
      tips: [
        { num: "1", title: "Email di Follow-up", desc: "Smetti di scrivere sempre le stesse email. Automatizza i follow-up dopo meeting, preventivi, ordini." },
        { num: "2", title: "Data Entry", desc: "Copia-incolla da un sistema all'altro? L'automazione può farlo in secondi, senza errori." },
        { num: "3", title: "Report Settimanali", desc: "I report si possono generare e inviare automaticamente ogni lunedì mattina." }
      ],
      cta: { title: "Vuoi automatizzare?", subtitle: "Scrivimi in DM o link in bio" }
    },
    caption: `💡 3 processi che DEVI automatizzare

1️⃣ EMAIL DI FOLLOW-UP
2️⃣ DATA ENTRY
3️⃣ REPORT SETTIMANALI

Quale automatizzeresti per primo?

💬 Scrivilo nei commenti!

👉 Oppure scrivimi in DM o clicca il link in bio

#automazione #produttività #tips #business`
  },
  {
    id: "tips-errori-carousel",
    type: "carousel",
    postType: "carousel",
    template: "tips-carousel",
    slides: ["cover", "tip1", "tip2", "tip3", "cta"],
    data: {
      cover: { title: "3 Errori da Evitare", subtitle: "Quando automatizzi il business" },
      tips: [
        { num: "1", title: "Automatizzare Tutto Subito", desc: "Inizia dai processi più ripetitivi e a basso rischio. Poi scala gradualmente." },
        { num: "2", title: "Ignorare il Team", desc: "Le persone devono capire e accettare le automazioni. Coinvolgile nel processo." },
        { num: "3", title: "Non Monitorare", desc: "Un'automazione non monitorata può creare più problemi di quanti ne risolva." }
      ],
      cta: { title: "Evita questi errori", subtitle: "Scrivimi in DM o link in bio" }
    },
    caption: `⚠️ 3 errori che vedo fare SEMPRE

❌ AUTOMATIZZARE TUTTO SUBITO
❌ IGNORARE IL TEAM
❌ NON MONITORARE

Hai fatto uno di questi errori?

💬 Raccontamelo nei commenti!

👉 Oppure scrivimi in DM o clicca il link in bio

#automazione #errori #tips #business`
  },

  // ============================================
  // FAQ
  // ============================================
  {
    id: "faq-tempo-slide",
    type: "slide",
    postType: "story",
    template: "promo-service.html",
    data: {
      badge: "FAQ",
      title: "Quanto Tempo Serve?",
      priceText: "Dipende dal progetto",
      features: ["Sito web: 1-2 settimane", "Automazione: 1 settimana", "Progetti complessi: su misura"],
      cta: "Scrivimi in DM"
    },
    caption: `⏱️ "Quanto tempo ci vuole?"

🌐 SITO WEB: 1-2 settimane
⚡ AUTOMAZIONE: 1 settimana
📊 DASHBOARD: 2-3 settimane

💬 Scrivi "INFO" nei commenti per dettagli!

👉 Oppure scrivimi in DM o clicca il link in bio

#tempi #progetti #FAQ #business`
  },
  {
    id: "faq-come-funziona",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "FAQ",
      title: "Come Funziona?",
      priceText: "Semplice e trasparente",
      features: ["1. Call conoscitiva gratuita", "2. Proposta su misura", "3. Sviluppo con feedback"],
      cta: "Scrivimi in DM"
    },
    caption: `🤔 "Come funziona lavorare con te?"

1️⃣ CALL GRATUITA - Ci conosciamo
2️⃣ PROPOSTA - Preventivo dettagliato
3️⃣ SVILUPPO - Feedback continuo

💬 Scrivi "COME" nei commenti per info!

👉 Oppure scrivimi in DM o clicca il link in bio

#processo #FAQ #business #trasparenza`
  },

  // ============================================
  // CHI SONO
  // ============================================
  {
    id: "chisono-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "CHI SONO",
      title: "Lorenzo Sarnataro",
      priceText: "Founder BI.Gen",
      features: ["Automazioni & AI", "Sviluppo Custom", "Business Intelligence"],
      cta: "Scrivimi in DM"
    },
    caption: `👋 Ciao, sono Lorenzo!

Aiuto aziende e professionisti a:
✅ Automatizzare processi ripetitivi
✅ Creare soluzioni software su misura
✅ Prendere decisioni basate sui dati

💬 Scrivi "CIAO" nei commenti per conoscerci!

👉 Oppure scrivimi in DM o clicca il link in bio

#aboutMe #business #automazione #BI`
  },

  // ============================================
  // BEHIND THE SCENES
  // ============================================
  {
    id: "bts-automazione-slide",
    type: "slide",
    postType: "story",
    template: "promo-service.html",
    data: {
      badge: "DIETRO LE QUINTE",
      title: "Come Creo Automazioni",
      priceText: "Il mio workflow",
      features: ["Analisi del processo", "Design del flusso", "Test e ottimizzazione"],
      cta: "Scrivimi in DM"
    },
    caption: `🔧 Dietro le quinte: come creo un'automazione

1️⃣ Mappo il processo manuale
2️⃣ Identifico i punti critici
3️⃣ Progetto e costruisco
4️⃣ Testo e ottimizzo

💬 Scrivi "WORKFLOW" nei commenti per vedere di più!

👉 Oppure scrivimi in DM o clicca il link in bio

#behindTheScenes #automazione #n8n #workflow`
  }
,
    // ============================================
  // TIPS & EDUCATIVI - NUOVI
  // ============================================
  {
    id: "tips-tool-carousel",
    type: "carousel",
    postType: "carousel",
    template: "tips-carousel",
    slides: ["cover", "tip1", "tip2", "tip3", "tip4", "tip5", "cta"],
    data: {
      cover: { title: "5 Tool per Automatizzare Gratis", subtitle: "Inizia senza spendere un euro" },
      tips: [
        { num: "1", title: "Make", desc: "Connetti app diverse con workflow visuali. Piano gratuito generoso." },
        { num: "2", title: "n8n", desc: "Open source e self-hosted. Potentissimo e completamente gratuito." },
        { num: "3", title: "Zapier", desc: "Il piu famoso. 100 task al mese gratis per iniziare." },
        { num: "4", title: "Google Apps Script", desc: "Automatizza Gmail, Sheets, Calendar. Gratis con Google." },
        { num: "5", title: "IFTTT", desc: "Semplicissimo per automazioni base. Ottimo per iniziare." }
      ],
      cta: { title: "Vuoi iniziare?", subtitle: "Ti aiuto a scegliere il tool giusto" }
    },
    caption: `🛠️ 5 Tool GRATUITI per automatizzare

1️⃣ Make - workflow visuali
2️⃣ n8n - open source potente
3️⃣ Zapier - il più famoso
4️⃣ Google Apps Script - gratis con Google
5️⃣ IFTTT - semplicissimo

💬 Scrivi "TOOL" nei commenti per consigli!

👉 Oppure scrivimi in DM o clicca il link in bio

#automazione #tool #gratis #produttività #nocode`
  },
  {
    id: "tips-errori-sito-carousel",
    type: "carousel",
    postType: "carousel",
    template: "tips-carousel",
    slides: ["cover", "tip1", "tip2", "tip3", "cta"],
    data: {
      cover: { title: "3 Errori che Uccidono il Tuo Sito", subtitle: "Li vedo fare ogni giorno" },
      tips: [
        { num: "1", title: "Lentezza", desc: "Un sito che carica in piu di 3 secondi perde il 40 percento dei visitatori." },
        { num: "2", title: "Non Mobile-First", desc: "Il 70 percento naviga da smartphone. Ottimizza per mobile." },
        { num: "3", title: "Nessuna CTA Chiara", desc: "Il visitatore non sa cosa fare. Ogni pagina deve avere UN obiettivo." }
      ],
      cta: { title: "Il tuo sito ha questi errori?", subtitle: "Scrivimi per un check gratuito" }
    },
    caption: `🚨 3 errori FATALI per il tuo sito web

❌ LENTEZZA - perdi il 40% dei visitatori
❌ NON MOBILE - il 70% naviga da telefono
❌ NESSUNA CTA - il visitatore è perso

💬 Scrivi "CHECK" nei commenti per un'analisi gratuita!

👉 Oppure scrivimi in DM o clicca il link in bio

#webdesign #sito #errori #business #conversioni`
  },
  {
    id: "tips-kpi-carousel",
    type: "carousel",
    postType: "carousel",
    template: "tips-carousel",
    slides: ["cover", "tip1", "tip2", "tip3", "tip4", "tip5", "cta"],
    data: {
      cover: { title: "5 KPI che Devi Monitorare", subtitle: "Se non misuri, non migliori" },
      tips: [
        { num: "1", title: "CAC", desc: "Costo Acquisizione Cliente. Quanto spendi per un nuovo cliente?" },
        { num: "2", title: "LTV", desc: "Lifetime Value. Quanto vale un cliente nel tempo?" },
        { num: "3", title: "Churn Rate", desc: "Tasso di abbandono. Quanti clienti perdi ogni mese?" },
        { num: "4", title: "MRR", desc: "Monthly Recurring Revenue. Entrate ricorrenti mensili." },
        { num: "5", title: "NPS", desc: "Net Promoter Score. I clienti ti consiglierebbero?" }
      ],
      cta: { title: "Monitora i tuoi KPI", subtitle: "Ti creo una dashboard su misura" }
    },
    caption: `📊 5 KPI che DEVI monitorare

1️⃣ CAC - Costo acquisizione cliente
2️⃣ LTV - Valore del cliente nel tempo
3️⃣ Churn - Tasso di abbandono
4️⃣ MRR - Entrate ricorrenti
5️⃣ NPS - Soddisfazione clienti

💬 Scrivi "KPI" nei commenti per una dashboard!

👉 Oppure scrivimi in DM o clicca il link in bio

#kpi #analytics #business #dati #dashboard`
  },
  {
    id: "tips-ai-prompt-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "AI TIPS",
      title: "3 Prompt AI Quotidiani",
      priceText: "Copia e usa subito",
      features: ["Riassumi email lunghe", "Genera idee contenuti", "Analizza dati Excel"],
      cta: "Scrivimi in DM"
    },
    caption: `🤖 3 Prompt AI che uso OGNI GIORNO

1️⃣ "Riassumi questa email in 3 bullet point"
2️⃣ "Dammi 10 idee per post su [TOPIC]"
3️⃣ "Analizza questi dati e trova pattern"

💬 Scrivi "PROMPT" nei commenti per la lista completa!

👉 Oppure scrivimi in DM o clicca il link in bio

#AI #prompt #chatgpt #produttività #tips`
  },
  {
    id: "tips-excel-addio-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "UPGRADE",
      title: "Excel Non Basta Piu",
      priceText: "E ora di evolvere",
      features: ["Non scala con i dati", "Errori umani frequenti", "Zero collaborazione real-time"],
      cta: "Scrivimi in DM"
    },
    caption: `📉 Excel ti sta frenando?

❌ Non scala con tanti dati
❌ Errori di copia-incolla
❌ Versioni ovunque

✅ Database
✅ Dashboard automatiche
✅ Dati sempre aggiornati

💬 Scrivi "UPGRADE" nei commenti per alternative!

👉 Oppure scrivimi in DM o clicca il link in bio

#excel #database #business #produttività`
  },
// ============================================
  // CASI STUDIO / BEFORE-AFTER
  // ============================================
  {
    id: "caso-email-carousel",
    type: "carousel",
    postType: "carousel",
    template: "tips-carousel",
    slides: ["cover", "tip1", "tip2", "tip3", "cta"],
    data: {
      cover: { title: "Da 4h a 10min", subtitle: "Automazione Email - Caso Reale" },
      tips: [
        { num: "1", title: "Il Problema", desc: "Il cliente passava 4 ore al giorno a scrivere email di follow-up ai lead." },
        { num: "2", title: "La Soluzione", desc: "Workflow automatico: nuovo lead > email personalizzata > reminder a 3 giorni." },
        { num: "3", title: "Il Risultato", desc: "Da 4 ore a 10 minuti. Tasso risposta aumentato del 35 percento." }
      ],
      cta: { title: "Vuoi risultati simili?", subtitle: "Scrivimi per una consulenza" }
    },
    caption: `📧 CASO STUDIO: Email Automation

⏰ PRIMA: 4 ore al giorno
⚡ DOPO: 10 minuti

💰 Risparmio: 20 ore a settimana
📈 Tasso risposta: +35%

💬 Scrivi "CASO" nei commenti per i dettagli!

👉 Oppure scrivimi in DM o clicca il link in bio

#casostudio #automazione #email #risultati`
  },
  {
    id: "caso-report-carousel",
    type: "carousel",
    postType: "carousel",
    template: "tips-carousel",
    slides: ["cover", "tip1", "tip2", "tip3", "cta"],
    data: {
      cover: { title: "Report Automatici", subtitle: "Prima vs Dopo - Caso Reale" },
      tips: [
        { num: "1", title: "Il Problema", desc: "Ogni lunedi 3 ore per creare report settimanali da 5 fonti diverse." },
        { num: "2", title: "La Soluzione", desc: "Dashboard automatica che aggrega dati e invia PDF ogni lunedi alle 8." },
        { num: "3", title: "Il Risultato", desc: "Zero lavoro manuale. Report sempre puntuali e senza errori." }
      ],
      cta: { title: "Automatizza i tuoi report", subtitle: "Scrivimi per info" }
    },
    caption: `📊 CASO STUDIO: Report Automatici

⏰ PRIMA: 3 ore ogni lunedì
⚡ DOPO: 0 minuti

✅ Zero lavoro manuale
✅ Mai più ritardi
✅ Zero errori

💬 Scrivi "REPORT" nei commenti per info!

👉 Oppure scrivimi in DM o clicca il link in bio

#report #automazione #dashboard #business`
  },
  {
    id: "caso-lead-carousel",
    type: "carousel",
    postType: "carousel",
    template: "tips-carousel",
    slides: ["cover", "tip1", "tip2", "tip3", "cta"],
    data: {
      cover: { title: "Lead Generation Auto", subtitle: "Da manuale a automatico" },
      tips: [
        { num: "1", title: "Il Problema", desc: "Lead dal sito finivano in una casella email. Spesso persi o dimenticati." },
        { num: "2", title: "La Soluzione", desc: "Form > CRM automatico > notifica Slack > email benvenuto > task commerciale." },
        { num: "3", title: "Il Risultato", desc: "Zero lead persi. Tempo risposta da 24h a 5 minuti. Conversioni +40 percento." }
      ],
      cta: { title: "Non perdere piu lead", subtitle: "Scrivimi per automatizzare" }
    },
    caption: `🎯 CASO STUDIO: Lead Generation

⏰ PRIMA: Lead persi, risposte in 24h
⚡ DOPO: Zero lead persi, risposta in 5 min

📈 Conversioni: +40%

💬 Scrivi "LEAD" nei commenti per info!

👉 Oppure scrivimi in DM o clicca il link in bio

#lead #crm #automazione #vendite`
  },
// ============================================
  // FAQ & OBIEZIONI
  // ============================================
  {
    id: "faq-costo-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "FAQ",
      title: "Quanto Costa Automatizzare?",
      priceText: "Meno di quanto pensi",
      features: ["Setup una tantum", "ROI in 2-3 mesi", "Risparmio continuo nel tempo"],
      cta: "Chiedi un preventivo"
    },
    caption: `💰 Quanto costa automatizzare?

La vera domanda è: quanto ti costa NON farlo?

✅ Setup una tantum
✅ ROI in 2-3 mesi
✅ Risparmio continuo

💬 Scrivi "COSTO" nei commenti per un preventivo!

👉 Oppure scrivimi in DM o clicca il link in bio

#automazione #roi #investimento #business`
  },
  {
    id: "faq-difficile-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "FAQ",
      title: "E Difficile da Implementare?",
      priceText: "Ci penso io",
      features: ["Tu spieghi il processo", "Io costruisco il workflow", "Tu approvi e via"],
      cta: "Scrivimi in DM"
    },
    caption: `🤔 È difficile implementare automazioni?

NO! Ecco come funziona:

1️⃣ Tu spieghi il processo
2️⃣ Io costruisco il workflow
3️⃣ Tu approvi e via!

💬 Scrivi "FACILE" nei commenti per info!

👉 Oppure scrivimi in DM o clicca il link in bio

#automazione #nocode #semplice #business`
  },
  {
    id: "faq-sicurezza-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "FAQ",
      title: "I Miei Dati Sono al Sicuro?",
      priceText: "Sicurezza prima di tutto",
      features: ["Connessioni criptate", "No accesso ai tuoi dati", "GDPR compliant"],
      cta: "Scrivimi in DM"
    },
    caption: `🔐 I miei dati sono al sicuro?

✅ API ufficiali
✅ Connessioni criptate
✅ GDPR compliant
✅ Zero accesso ai tuoi dati

💬 Scrivi "SICURO" nei commenti per dettagli!

👉 Oppure scrivimi in DM o clicca il link in bio

#sicurezza #privacy #gdpr #dati`
  },
  {
    id: "faq-pmi-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "FAQ",
      title: "Anche per Piccole Aziende?",
      priceText: "Soprattutto per PMI",
      features: ["Budget contenuti", "Risultati immediati", "Scala con te"],
      cta: "Scrivimi in DM"
    },
    caption: `🏢 Automazioni solo per grandi aziende?

NO! Le PMI ne beneficiano di più:

✅ Meno risorse = più bisogno di automatizzare
✅ Budget contenuti
✅ ROI veloce

💬 Scrivi "PMI" nei commenti per info!

👉 Oppure scrivimi in DM o clicca il link in bio

#pmi #smallbusiness #automazione #startup`
  },
// ============================================
  // ENGAGEMENT / INTERATTIVI
  // ============================================
  {
    id: "quiz-tempo-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "QUIZ",
      title: "Quanto Tempo Perdi?",
      priceText: "Fai il test",
      features: ["Rispondi a 3 domande", "Scopri ore sprecate", "Ricevi consigli mirati"],
      cta: "Scrivi QUIZ in DM"
    },
    caption: `⏱️ QUIZ: Quanto tempo perdi ogni settimana?

1️⃣ Quante email scrivi al giorno?
2️⃣ Quanto tempo per i report?
3️⃣ Quanti copia-incolla fai?

Se hai risposto "tanti"... hai bisogno di automazioni!

💬 Scrivi "QUIZ" nei commenti per il risultato!

👉 Oppure scrivimi in DM o clicca il link in bio

#quiz #produttività #tempo #automazione`
  },
  {
    id: "poll-tool-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "POLL",
      title: "Quale Tool Usi di Piu?",
      priceText: "Vota nei commenti",
      features: ["A - Excel", "B - Google Sheets", "C - Software dedicato"],
      cta: "Commenta A, B o C"
    },
    caption: `📊 SONDAGGIO: Quale tool usi per i dati?

A - Excel 📗
B - Google Sheets 📊
C - Software dedicato 💻
D - Altro ❓

💬 Commenta A, B, C o D!

👉 Oppure scrivimi in DM per consigli

#poll #tool #excel #sheets #business`
  },
  {
    id: "thisorthat-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "THIS OR THAT",
      title: "Manuale vs Automatico",
      priceText: "Tu cosa preferisci?",
      features: ["Controllo manuale totale", "oppure", "Automazione intelligente"],
      cta: "Commenta la tua scelta"
    },
    caption: `⚔️ MANUALE vs AUTOMATICO

🖐️ MANUALE: Controllo totale, tempo infinito
🤖 AUTOMATICO: Velocità, zero errori

La mia risposta? ENTRAMBI.
Automatizza il ripetitivo, concentrati sul creativo.

💬 Commenta "MANUALE" o "AUTO"!

👉 Oppure scrivimi in DM o clicca il link in bio

#thisorthat #automazione #business #scelta`
  },
// ============================================
  // STATISTICHE / DATI
  // ============================================
  {
    id: "stat-tempo-video",
    type: "video",
    postType: "reel",
    template: "video-promo-v2.html",
    data: {
      badge: "STATISTICA",
      title: "40% del Tempo e Spreco",
      priceText: "Studio McKinsey 2024",
      features: ["Task ripetitivi evitabili", "Processi manuali lenti", "Errori da correggere"],
      cta: "Riduci lo spreco"
    },
    caption: `📊 Il 40% del tempo lavorativo è SPRECATO

Fonte: McKinsey 2024

👉 2 giorni a settimana persi
👉 8 giorni al mese
👉 96 giorni all'anno!

Email, report, data entry... tutto automatizzabile.

💬 Scrivi "TEMPO" nei commenti per analisi gratuita!

👉 Oppure scrivimi in DM o clicca il link in bio

#statistica #tempo #produttività #automazione`
  },
  {
    id: "stat-roi-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "ROI",
      title: "ROI Medio: 300%",
      priceText: "Dati reali",
      features: ["Investimento recuperato in 3 mesi", "Risparmio continuo", "Zero costi nascosti"],
      cta: "Calcola il tuo ROI"
    },
    caption: `💰 ROI medio automazioni: 300%

Ogni euro investito ne ritorna 3.

Esempio:
💸 Investimento: 500€
📈 Risparmio annuo: 1.500€+

💬 Scrivi "ROI" nei commenti per calcolare il tuo!

👉 Oppure scrivimi in DM o clicca il link in bio

#roi #investimento #automazione #business`
  },
  {
    id: "stat-ai-adoption-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "TREND 2025",
      title: "80% Aziende Usa AI",
      priceText: "Non restare indietro",
      features: ["Adozione in crescita", "Chi non si adatta perde", "Inizia ora"],
      cta: "Scrivimi in DM"
    },
    caption: `🚀 L'80% delle aziende usa già AI nel 2025

E tu?

Non è questione di SE, ma di QUANDO.
Chi aspetta resta indietro.

💬 Scrivi "AI" nei commenti per iniziare!

👉 Oppure scrivimi in DM o clicca il link in bio

#ai #trend2025 #business #futuro`
  },
// ============================================
  // BEHIND THE SCENES
  // ============================================
  {
    id: "bts-routine-video",
    type: "video",
    postType: "reel",
    template: "video-promo-v2.html",
    data: {
      badge: "BEHIND THE SCENES",
      title: "La Mia Routine Automatizzata",
      priceText: "Ogni mattina",
      features: ["Inbox zero automatico", "Report pronti alle 8", "Task prioritizzati da AI"],
      cta: "Scopri come"
    },
    caption: `☀️ La mia routine è 80% automatizzata

Mentre faccio colazione:
✅ Email filtrate
✅ Report pronti
✅ Task prioritizzati
✅ Social programmati

💬 Scrivi "ROUTINE" nei commenti per dettagli!

👉 Oppure scrivimi in DM o clicca il link in bio

#routine #behindthescenes #automazione #produttività`
  },
  {
    id: "bts-workflow-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "BEHIND THE SCENES",
      title: "Un Workflow Reale",
      priceText: "Dietro le quinte",
      features: ["Trigger: nuovo cliente", "20 azioni automatiche", "Zero intervento manuale"],
      cta: "Scrivimi in DM"
    },
    caption: `🔧 Dietro le quinte: nuovo cliente

1️⃣ CRM aggiornato
2️⃣ Email benvenuto inviata
3️⃣ Fattura generata
4️⃣ Task al team

Tutto in 3 secondi. Zero click.

💬 Scrivi "WORKFLOW" nei commenti per vedere!

👉 Oppure scrivimi in DM o clicca il link in bio

#workflow #behindthescenes #automazione`
  },
  {
    id: "bts-toolstack-slide",
    type: "slide",
    postType: "post",
    template: "promo-service.html",
    data: {
      badge: "TOOL STACK",
      title: "I Tool che Uso Ogni Giorno",
      priceText: "Il mio setup",
      features: ["n8n per automazioni", "Notion per docs", "Claude per AI"],
      cta: "Scrivimi in DM"
    },
    caption: `🛠️ Il mio tool stack

⚡ n8n - automazioni
📝 Notion - docs
🤖 Claude - AI
💬 Slack - comunicazione
📊 Metabase - dashboard

💬 Scrivi "STACK" nei commenti per la lista completa!

👉 Oppure scrivimi in DM o clicca il link in bio

#toolstack #tool #produttività #setup`
  },
];

function getDailyContent(count = 5) {
  const shuffled = [...CONTENT_POOL].sort(() => Math.random() - 0.5);
  const selected = [];
  const types = { video: 0, slide: 0, carousel: 0 };

  for (const content of shuffled) {
    if (selected.length >= count) break;
    if (types[content.type] < 2) {
      selected.push(content);
      types[content.type]++;
    }
  }

  if (selected.length < count) {
    for (const content of shuffled) {
      if (selected.length >= count) break;
      if (!selected.includes(content)) {
        selected.push(content);
      }
    }
  }

  return selected;
}

module.exports = {
  CONTENT_POOL,
  getDailyContent,
  VIDEO_STYLES,
  SLIDE_STYLES,
  CAROUSEL_STYLES,
  getRandomStyle
};
