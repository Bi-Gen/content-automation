# Carousel Generator - Fase 2: Multi-Brand

## Obiettivo
Trasformare il tool in una piattaforma multi-brand dove ogni cliente può configurare il proprio brand e generare caroselli personalizzati.

---

## Database (SQLite)

```sql
USERS
├── id
├── email
├── password_hash
├── created_at
└── telegram_chat_id

BRANDS
├── id
├── user_id (FK)
├── name ("BI.Gen", "Fitnest", ecc)
├── website ("bi-gen.it", "fitnest.it")
├── tagline ("Automazioni & AI")
├── primary_color ("#6366F1")
├── secondary_color ("#8B5CF6")
├── background_color ("#0A0A0A")
├── text_color ("#FFFFFF")
├── sector ("tech", "fitness", "food", ecc)
├── logo_url (opzionale)
└── created_at

CAROUSELS
├── id
├── brand_id (FK)
├── theme
├── slides_json
├── caption
├── hashtags
├── created_at
└── telegram_sent (boolean)
```

---

## Pagine da creare

| Pagina | Funzione |
|--------|----------|
| /login | Accesso utente |
| /register | Registrazione nuovo utente |
| /dashboard | Home dopo login |
| /brand | Configurazione brand (colori, nome, ecc) |
| /generate | Form generazione carosello |
| /history | Lista caroselli generati |

---

## Flusso Utente

### Primo accesso:
1. Registrazione (email + password)
2. Configura brand:
   - Nome brand
   - Sito web
   - Colore principale (color picker)
   - Colore sfondo
   - Settore/nicchia
   - Telegram Chat ID
3. Genera primo carosello

### Uso successivo:
1. Login
2. Genera carosello (brand già configurato)
3. Riceve su Telegram

---

## Template dinamici

I template HTML accetteranno colori come parametri:

```html
<!-- Prima (hardcoded) -->
background: #6366F1;

<!-- Dopo (dinamico) -->
background: {{primary_color}};
```

---

## Task di sviluppo

| # | Task | Tempo |
|---|------|-------|
| 1 | Setup database SQLite + modelli | 30 min |
| 2 | Sistema autenticazione (login/register) | 45 min |
| 3 | Pagina configurazione brand | 30 min |
| 4 | Aggiornare template per colori dinamici | 30 min |
| 5 | Aggiornare API generate per multi-brand | 30 min |
| 6 | Pagina storico caroselli | 20 min |
| 7 | Test e fix | 30 min |

**Totale stimato: 3-4 ore**

---

## Brand di test

### Brand 1: BI.Gen
- Website: bi-gen.it
- Primary: #6366F1
- Background: #0A0A0A
- Sector: tech/automazioni

### Brand 2: Fitnest
- Website: fitnest.it
- Primary: TBD
- Background: TBD
- Sector: fitness

---

## Note
- Autenticazione: email + password (semplice)
- Un unico bot Telegram, chat_id diversi per utente
- Limiti: da definire (free tier vs paid)

Creato: 2026-01-09
