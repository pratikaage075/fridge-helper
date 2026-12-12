```markdown
# 🍳 Fridge Helper — What Can I Cook With This?

A lightweight web application that turns whatever random ingredients are sitting in your fridge or pantry into 2–3 practical, step-by-step recipes—powered by **Google Gemini** (`gemini-3.5-flash-lite`) and hosted on **Cloudflare Workers** with a secure server-side API proxy.

🌐 **Live Demo:** [fridge-helper.pratikaage5588.workers.dev](https://fridge-helper.pratikaage5588.workers.dev)

---

## ✨ Features

- **Strict Ingredient Matching:** Generates recipes using *only* the ingredients you list plus basic pantry staples (salt, cooking oil/butter, water, black pepper).
- **Optional Extras Separation:** Keeps unlisted ingredients isolated in an **Optional Extras** badge list so you never get stuck mid-recipe missing a key item.
- **Kitchen & Time Filters:** Filter recipes by max cooking time (*Any, Under 15 mins, Under 30 mins*) and equipment (*Standard Stovetop, Single Induction + One Pan/Pot, Microwave Only, No-Cook*).
- **One-Click Combos & Copy:** Includes quick preset ingredient combos for instant testing and a **Copy Recipe** button on every card.
- **Zero-Exposure API Key Security:** Static frontend assets are served directly from Cloudflare's edge while API requests route through `/api/recipes`, keeping `GEMINI_API_KEY` encrypted inside Cloudflare Worker Secrets.

---

## 🏗️ Architecture & Tech Stack

```text
Browser (public/index.html)
   │
   ├── GET  /             ──▶ Cloudflare Static Assets (HTML / Tailwind CSS / Vanilla JS)
   └── POST /api/recipes  ──▶ Cloudflare Worker (src/index.js)
                                 │  (Attaches encrypted env.GEMINI_API_KEY)
                                 ▼
                              Google Gemini API (gemini-3.5-flash-lite)

```

* **Frontend:** HTML5, Tailwind CSS (CDN), Vanilla JavaScript
* **Backend / Edge Proxy:** Cloudflare Workers (`src/index.js`)
* **AI Model:** Google Gemini API (`gemini-3.5-flash-lite`) with Structured JSON Schema output
* **CLI & Deployment:** Cloudflare Wrangler

---

## 📂 Project Structure

```text
fridge-helper/
├── public/
│   └── index.html       # Frontend UI and structured prompt logic
├── src/
│   └── index.js         # Cloudflare Worker proxy for /api/recipes & static asset serving
├── wrangler.jsonc       # Cloudflare Workers & Static Assets configuration
├── .gitignore           # Excludes node_modules, .dev.vars, and .wrangler
└── README.md

```

---

## 🚀 Local Setup & Deployment

### Prerequisites

* [Node.js](https://nodejs.org/) (v18+ recommended)
* A [Cloudflare](https://dash.cloudflare.com/) account
* A [Google AI Studio](https://aistudio.google.com/apikey) Gemini API key

### 1. Clone & Install Wrangler

```bash
git clone [https://github.com/pratikaage075/fridge-helper.git](https://github.com/pratikaage075/fridge-helper.git)
cd fridge-helper
npm install -D wrangler

```

### 2. Run Locally

Create a `.dev.vars` file in the root directory (ignored by Git) to store your local API key:

```env
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"

```

Start the local Cloudflare Worker development server:

```bash
npx wrangler dev

```

Open `http://localhost:8787` in your browser.

### 3. Deploy to Cloudflare Workers

Authenticate Wrangler, upload your encrypted API key secret, and deploy:

```bash
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
npx wrangler deploy

```

---

## 🔒 Security Design

* **No Client-Side Secrets:** The browser never communicates with `generativelanguage.googleapis.com` directly and never has access to the API key.
* **Encrypted Secret Storage:** `GEMINI_API_KEY` is stored as an encrypted Cloudflare Worker Secret (`env.GEMINI_API_KEY`) and injected strictly at runtime on the server.
* **XSS Prevention:** All dynamic recipe text returned by the LLM is HTML-escaped before rendering into the DOM.

```

---

### Push `README.md` to GitHub
Run these commands in your VS Code PowerShell terminal:

```powershell
git add README.md
git commit -m "Add project README"
git push

```
