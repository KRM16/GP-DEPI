<div align="center">
  <img src="./public/pg-logo.svg" alt="PortfolioGenie Logo" width="80" height="80" />
  <h1>PortfolioGenie</h1>
  <p><strong>Turn your real GitHub repositories into a clean, shareable developer portfolio in minutes.</strong></p>

  <p>
    <code>React 19</code> •
    <code>Vite</code> •
    <code>Tailwind CSS 4</code> •
    <code>React Router</code> •
    <code>Firebase</code>
  </p>

  <p>
    📄 <a href="./docs/PortfolioGenie-DEPI-Roadmap.pdf"><strong>View DEPI Project Roadmap (PDF)</strong></a>
  </p>
</div>


---

## ✨ Key Features

* **Authentic GitHub Sync:** Fetches your real profile details, languages, stars, and repositories directly from the GitHub REST API (with 10-minute smart caching).
* **Zero Fake Metrics:** Every project case study is generated strictly from your actual GitHub data—no invented numbers or placeholders.
* **Multiple Developer Templates:** Switch between layouts tailored for engineers, including **Bento Architect**, **Terminal Neo (CLI)**, and **Clean Minimalist**.
* **Interactive Studio & Assistant:** Customize your target role, polish your bio, and preview changes in real time before publishing.
* **Shareable Public Links:** Saves locally on your device for instant previews and publishes to **Firebase Firestore** so anyone can view your portfolio at `/portfolio/<username>`.

---

## 🚀 Getting Started

### 1. Clone & Install
```bash
git clone https://github.com/KRM16/GP-DEPI.git
cd GP-DEPI
npm install
```

### 2. Configure Environment Variables
Copy the example environment file and add your Firebase project credentials:
```bash
cp .env.example .env.local
```

### 3. Run Locally
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 🛠️ Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local development server |
| `npm run build` | Builds the app for production |
| `npm run lint` | Checks code quality using ESLint |
| `npm run lint:fix` | Automatically fixes ESLint formatting issues |
| `npm test` | Runs unit tests with Vitest |

---

## ⚙️ How It Works

1. **Sign In:** Log in using GitHub OAuth (recommended—automatically detects your GitHub username) or Email/Password.
2. **Fetch Repositories:** Enter any public GitHub username in **AI Studio** to load its repositories.
3. **Select & Customize:** Pick **as many projects as you like** (Select all / Clear), choose your target engineering role, and select a visual template.
4. **Generate & Share:** Build your portfolio and share your unique link (`/portfolio/<username>`).

## 🤖 AI (Groq)

With an AI key configured, PortfolioGenie:

* writes a **STAR case study for every selected repo** from its metadata + README (batched, 5 repos per request, results cached),
* writes a **professional summary** + 3 highlights for the developer (shown in every template),
* powers the **assistant** ("rewrite my summary", "change my role to Backend Developer").

Without a key, or if the API errors / is rate limited, everything falls back to rule-based text built only from real GitHub data. The AI is instructed never to invent metrics, employers or years of experience.

**Setup**

```bash
# .env.local  (local development / demo)
VITE_GROQ_API_KEY=gsk_...
```

> ⚠️ `VITE_*` variables are bundled into the public JavaScript, and Groq keys cannot be restricted to a domain. For a public deployment use the included serverless proxy instead: deploy to Vercel, set `GROQ_API_KEY` (server-side) and `VITE_AI_PROXY_URL=/api/ai` — `api/ai.js` forwards requests with a model allow-list and size limits, and the key never reaches the browser.

Default models: `openai/gpt-oss-120b`, then `openai/gpt-oss-20b` (override with `VITE_GROQ_MODEL`). Groq retired `llama-3.3-70b-versatile` and `llama-3.1-8b-instant` on 2026-08-16.

---

## 📁 Project Structure

```text
├── public/
│   └── pg-logo.svg              # Brand favicon & logo
├── src/
│   ├── components/
│   │   ├── portfolio/           # Bento (4 themes), Terminal, and Minimalist templates
│   │   ├── icons/               # Reusable SVG icons
│   │   ├── BuilderPage.jsx      # Interactive portfolio studio
│   │   ├── PortfolioView.jsx    # Public portfolio renderer
│   │   └── ...                  # Landing, Auth, Profile, and Info pages
│   ├── services/
│   │   ├── githubService.js     # GitHub API client + session caching
│   │   ├── aiService.js         # Case studies, developer summary & assistant (AI + fallback)
│   │   ├── llmService.js        # Groq client (direct key or proxy)
│   │   └── portfolioService.js  # localStorage & Firestore persistence
│   ├── data/
│   │   └── templates.js         # Portfolio templates metadata
│   ├── utils/                   # Username validation & auth error helpers
│   ├── test/                    # Vitest unit tests
│   ├── AuthContext.jsx          # Authentication state provider
│   └── firebase.js              # Firebase & lazy-loaded Firestore setup
├── api/ai.js                    # Optional Vercel proxy that keeps GROQ_API_KEY server-side
├── firestore.rules              # Security rules for public portfolios
└── .env.example                 # Template for required environment variables
```

---

## 🔐 Firebase Setup Checklist

To enable authentication and public portfolio sharing on your own deployment:

1. **Authentication:** Enable **GitHub** and **Email/Password** sign-in methods in Firebase Console.
2. **Authorized Domains:** Add your production domain (e.g., `your-app.vercel.app`) under **Authentication → Settings → Authorized domains**.
3. **API Key Security:** Restrict your Firebase Web API key to your localhost and production domains in Google Cloud Console.
4. **Firestore Database:** Create a Firestore database and deploy the rules located in `firestore.rules`.

---

## 🗺️ Roadmap & Future Improvements

* **More layouts:** `ai-engineer`, `mobile-craft` and `product-engineer` now have their own themes and wording on the Bento layout; fully custom layouts are a possible next step.
* **Dynamic Link Previews:** Add SSR/prerendering for rich OpenGraph cards when sharing portfolio links on LinkedIn or X.
