<div align="center">
  <img src="./public/pg-logo.svg" alt="PortfolioGenie Logo" width="80" height="80" />
  <h1>PortfolioGenie</h1>
  <p><strong>Turn your real GitHub repositories into a clean, shareable developer portfolio in minutes.</strong></p>

  <p>
    <img src="https://shields.io" alt="React 19" />
    <img src="https://shields.io" alt="Vite" />
    <img src="https://shields.io" alt="Tailwind CSS" />
    <img src="https://shields.io" alt="Firebase" />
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
git clone https://github.com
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
3. **Select & Customize:** Pick up to **4 showcase projects**, choose your target engineering role, and select a visual template.
4. **Generate & Share:** Build your portfolio and share your unique link (`/portfolio/<username>`).

> **Note on the AI Assistant:** The built-in assistant is currently rule-based for fast bio and role refinements. To connect a live LLM (such as Google Gemini), route requests through a serverless backend function so API keys remain hidden from the browser.

---

## 📁 Project Structure

```text
├── public/
│   └── pg-logo.svg              # Brand favicon & logo
├── src/
│   ├── components/
│   │   ├── portfolio/           # Bento, Terminal, and Minimalist templates
│   │   ├── icons/               # Reusable SVG icons
│   │   ├── BuilderPage.jsx      # Interactive portfolio studio
│   │   ├── PortfolioView.jsx    # Public portfolio renderer
│   │   └── ...                  # Landing, Auth, Profile, and Info pages
│   ├── services/
│   │   ├── githubService.js     # GitHub API client + session caching
│   │   ├── aiService.js         # Case study synthesis & assistant logic
│   │   └── portfolioService.js  # localStorage & Firestore persistence
│   ├── data/
│   │   └── templates.js         # Portfolio templates metadata
│   ├── utils/                   # Username validation & auth error helpers
│   ├── test/                    # Vitest unit tests
│   ├── AuthContext.jsx          # Authentication state provider
│   └── firebase.js              # Firebase & lazy-loaded Firestore setup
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

* **Live LLM Integration:** Connect a serverless endpoint (e.g., Gemini API) to analyze repository `README.md` files for deeper project storytelling.
* **Dedicated Layouts:** Expand `ai-engineer`, `mobile-craft`, and `product-engineer` templates beyond the Bento layout.
* **Dynamic Link Previews:** Add SSR/prerendering for rich OpenGraph cards when sharing portfolio links on LinkedIn or X.
