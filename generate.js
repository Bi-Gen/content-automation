const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

const BRAND = {
  name: "BI.Gen",
  website: "bi-gen.it",
  primaryColor: "#6366F1",
  sector: "Automazioni e AI per PMI italiane"
};

async function generateCarouselContent(theme) {
  const prompt = `Sei un esperto di social media marketing. Genera contenuti per un carosello Instagram di 6 slide per il brand "${BRAND.name}" (${BRAND.sector}).

TEMA: ${theme}

Genera un JSON con questa struttura ESATTA (rispondi SOLO con il JSON, niente altro):

{
  "carousel": {
    "cover": {
      "title": "domanda o frase hook accattivante (max 60 caratteri)",
      "subtitle": "Automazioni • AI • Business Intelligence"
    },
    "problem": {
      "title": "Il problema",
      "bullet1": "primo problema/pain point (max 40 caratteri)",
      "bullet2": "secondo problema (max 40 caratteri)",
      "bullet3": "terzo problema (max 40 caratteri)"
    },
    "insight": {
      "question": "domanda retorica che introduce la soluzione (max 50 caratteri)",
      "highlight": "frase impatto con beneficio principale (max 45 caratteri)"
    },
    "solution": {
      "item1": "prima soluzione offerta (max 40 caratteri)",
      "item2": "seconda soluzione (max 40 caratteri)",
      "item3": "terza soluzione (max 40 caratteri)"
    },
    "benefits": {
      "benefit1": "primo risultato concreto (max 35 caratteri)",
      "benefit2": "secondo risultato (max 35 caratteri)",
      "benefit3": "terzo risultato (max 35 caratteri)"
    },
    "cta": {
      "title": "domanda finale che invita all azione (max 40 caratteri)",
      "cta": "testo bottone CTA (max 20 caratteri)",
      "footer": "${BRAND.website} | Automazioni e AI"
    }
  },
  "caption": "caption Instagram coinvolgente con emoji, max 200 caratteri, che riassume il valore e invita a scorrere. Termina con una call to action.",
  "hashtags": "#automazione #AI #PMI #business #italia #digitalizzazione #workflow #risparmiotempo #produttivita #tech"
}`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1500,
    messages: [{ role: "user", content: prompt }]
  });

  const text = response.content[0].text;
  
  // Parse JSON from response
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Could not parse JSON from Claude response");
  }
  
  return JSON.parse(jsonMatch[0]);
}

module.exports = { generateCarouselContent, BRAND };
