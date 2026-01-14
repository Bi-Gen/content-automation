const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

const BRAND = {
  name: "FitNest",
  website: "fitnest.it",
  primaryColor: "#10b981",
  sector: "Marketplace che connette spazi fitness con chi vuole allenarsi",
  targets: {
    utenti: "Persone che cercano spazi per allenarsi (palestre, sale yoga, campi sportivi, piscine)",
    host: "Proprietari di spazi fitness (palestre, studi boutique, centri sportivi, hotel con gym) che vogliono monetizzare i loro spazi con commissioni basse (5%), pagamenti in 24h, zero costi fissi, gestione automatizzata",
    trainer: "Personal trainer freelance che cercano spazi dove svolgere sessioni con i propri clienti"
  }
};

async function generateCarouselContent(theme) {
  const systemPrompt = `Sei un esperto di marketing per ${BRAND.name}, un ${BRAND.sector}.

FitNest si rivolge a 3 TARGET diversi:
1. UTENTI: ${BRAND.targets.utenti}
2. HOST: ${BRAND.targets.host}  
3. TRAINER: ${BRAND.targets.trainer}

Analizza il tema richiesto e genera contenuti appropriati per il target corretto.
Se il tema riguarda monetizzare spazi, guadagnare, gestione prenotazioni -> target HOST
Se il tema riguarda trovare clienti, spazi per allenarsi con clienti -> target TRAINER
Se il tema riguarda allenarsi, trovare palestre, workout -> target UTENTI

IMPORTANTE: Rispondi SOLO con un oggetto JSON valido, senza markdown, senza backtick, senza spiegazioni.`;

  const userPrompt = `Genera un carosello Instagram di 6 slide sul tema: "${theme}"

Il JSON deve avere questa struttura esatta:
{
  "slides": {
    "cover": {
      "hook": "frase breve e accattivante (max 6 parole)",
      "subtitle": "sottotitolo descrittivo (max 10 parole)"
    },
    "problem": {
      "title": "Il Problema",
      "points": ["punto 1", "punto 2", "punto 3"]
    },
    "insight": {
      "title": "Lo Sapevi?",
      "stat": "percentuale o dato rilevante",
      "description": "spiegazione del dato"
    },
    "solution": {
      "title": "La Soluzione",
      "points": ["punto 1", "punto 2", "punto 3"]
    },
    "benefits": {
      "title": "I Benefici",
      "points": ["beneficio 1", "beneficio 2", "beneficio 3", "beneficio 4"]
    },
    "cta": {
      "badge": "parola singola tipo INIZIA o SCOPRI o UNISCITI",
      "title": "prima parte del titolo",
      "highlight": "parola evidenziata",
      "subtitle": "sottotitolo della CTA (invito a visitare fitnest.it)",
      "cta": "LINK IN BIO oppure SCOPRI DI PIU oppure VAI SU FITNEST.IT (mai SCARICA APP)"
    }
  },
  "caption": "caption per Instagram con emoji e call to action che invita a cliccare il link in bio",
  "hashtags": "#hashtag1 #hashtag2 ... (10-15 hashtag rilevanti)"
}`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 2000,
    messages: [
      { role: "user", content: userPrompt }
    ],
    system: systemPrompt
  });

  const text = response.content[0].text;
  return JSON.parse(text);
}

module.exports = { generateCarouselContent, BRAND };
