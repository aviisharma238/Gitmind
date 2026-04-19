<div align="center">

```
 ██████╗██╗████████╗███╗   ███╗██╗███╗   ██╗██████╗ 
██╔════╝██║╚══██╔══╝████╗ ████║██║████╗  ██║██╔══██╗
██║  ███╗██║   ██║   ██╔████╔██║██║██╔██╗ ██║██║  ██║
██║   ██║██║   ██║   ██║╚██╔╝██║██║██║╚██╗██║██║  ██║
╚██████╔╝██║   ██║   ██║ ╚═╝ ██║██║██║ ╚████║██████╔╝
 ╚═════╝ ╚═╝   ╚═╝   ╚═╝     ╚═╝╚═╝╚═╝  ╚═══╝╚═════╝ 
```

### 🧠 Your AI-Powered Serverless GitHub Assistant

<br>

[![Next.js](https://img.shields.io/badge/Next.js-16+-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth_&_DB-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![GitHub API](https://img.shields.io/badge/GitHub_API-Live-f59e0b?style=for-the-badge&logo=github&logoColor=white)](https://docs.github.com/en/rest)
[![GROQ](https://img.shields.io/badge/GROQ-Optional_LLM-ec4899?style=for-the-badge&logoColor=white)](https://console.groq.com)

<br>

> *Talk to GitHub the way you think. No CLI flags. No API docs. Just words.*

<br>

</div>

---

<br>

## ✦ What Is Gitmind?

Gitmind is a **browser-native conversational interface** that connects directly to the live GitHub API — no backend, no proprietary database, no middleman server. You type natural language commands and the agent handles the rest: fetching profiles, managing repositories, writing READMEs, reading issues, pushing files, and more.

Think of it as a GitHub power-user toolkit wrapped in a stunning glassmorphism UI that speaks human. Your credentials never leave your local environment unless explicitly synced to your own Firebase cloud account.

<br>

## ⚡ Feature Matrix

<div align="center">

| Category | Capability | Status |
|:---|:---|:---:|
| 👤 **Profile** | Live profile lookup & owned repo count | ✅ |
| 📦 **Repositories** | List, get details, create, update, delete | ✅ |
| 🔍 **Search** | Search repositories across GitHub | ✅ |
| 📖 **README** | Read & write READMEs for repos and profiles | ✅ |
| 🐛 **Issues** | List, create, and close issues | ✅ |
| 🌿 **Branches** | List all branches in a repository | ✅ |
| 📤 **Smart Push** | Upload massive folders/files with base64 push | ✅ |
| 💬 **LLM Chat** | General AI replies via GROQ | ✅ |
| ☁️ **Cloud Sync** | Auto-save credentials securely via Google Auth & Firestore | ✅ |

</div>

<br>

## 🚀 Quick Start (Local Setup)

Because Gitmind is entirely serverless, you need to plug in your own API tokens to utilize its power.

```bash
# 1. Clone the repository
git clone https://github.com/aviisharma238/Gitmind.git
cd Gitmind

# 2. Install dependencies
npm install
```

### 3. Setup Firebase Core Services
You will need a Firebase Project with **Firestore** and **Google Authentication** enabled. Create a file named `.env.local` in the root of your project:

```env
NEXT_PUBLIC_FIREBASE_API_KEY="your_api_key"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your_firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your_project_id"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your_firebasestorage.app"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your_messaging_id"
NEXT_PUBLIC_FIREBASE_APP_ID="your_app_id"
```

### 4. Fire it up
```bash
npm run dev
```

> Open the local URL `http://localhost:3000` in your browser. Head to the `/auth` page to securely sign in via Google and insert your GitHub Access Token.

<br>

## 🔑 Token Setup

### `GITHUB_TOKEN` — Required

Create a **Personal Access Token (classic)** at [github.com/settings/tokens](https://github.com/settings/tokens?scopes=repo,user,workflow&description=Gitmind+Agent) with these scopes:

```
☑  repo          — Full control of private repositories
☑  user          — Read all user profile data
☑  workflow      — Update GitHub Action workflows
```

> Stored locally in your browser storage or symmetrically encrypted in your Firebase account.

<br>

### `GROQ_API_KEY` — Optional

Enables the LLM to process your intent and answer general-purpose AI chat for non-GitHub questions.

Get yours free at [console.groq.com/keys](https://console.groq.com/keys).

<br>

## 🧭 First Run Walkthrough

```
Step 1 ──► Open the app in your browser
Step 2 ──► Navigate to the "Auth" tab
Step 3 ──► Sign in with Google (optional for cloud sync)
Step 4 ──► Paste your GitHub token & GROQ key
Step 5 ──► Switch to the "Chat" tab and start typing!
```

<br>

## 💬 Example Commands

Speak naturally. The agent understands intent.

```
┌─────────────────────────────────────────────────────────────┐
│  PROFILE & REPOS                                            │
│                                                             │
│  → "How many repositories do I have?"                       │
│  → "Show my profile"                                        │
│  → "List my 3 most recently created repositories"           │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  FILES & PUSHES                                             │
│                                                             │
│  → "Push these files to aviisharma238/Gitmind"              │
│  → "Add this README to my profile"                          │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  DANGER ZONE                                                │
│                                                             │
│  → "Delete repo aviisharma238/sandbox-repo"                 │
└─────────────────────────────────────────────────────────────┘
```

<br>

## 🏗️ Architecture Overview

```
┌──────────────────────────────────────────────────────────────┐
│                        BROWSER                               │
│                                                              │
│   ┌──────────┐    ┌───────────────┐    ┌─────────────────┐   │
│   │   Chat   │───►│  Agent Core   │───►│   GitHub REST   │   │
│   │   UI     │    │  (Intent +    │    │      API        │   │
│   │          │    │   Dispatch)   │    │   (Live Data)   │   │
│   └──────────┘    └───────┬───────┘    └─────────────────┘   │
│                           │                                  │
│                    ┌──────▼──────┐                           │
│                    │  GROQ LLM   │                           │
│                    │  (Inference)│                           │
│                    └─────────────┘                           │
│                                                              │
│   Cloud Sync: Firebase Auth + Firestore (End-to-End Encrypted)│
└──────────────────────────────────────────────────────────────┘
```

**Key design principles:**
- 🚫 No proprietary backend server logging your requests
- 🔒 Credentials stored only in your local storage or encrypted in Firebase
- 🌐 All GitHub operations hit the live GitHub REST API directly from the client network

<br>

## 📁 Project Structure

```
Gitmind/
├── 📂 app/              # Next.js App Router (Auth, Chat, Features, Docs)
├── 📂 components/       # UI components (Navbar, RobotIcon, etc.)
├── 📂 lib/              # Firebase config, Constants & APIs
├── 📄 next.config.mjs   # Next.js configurations
└── 📄 README.md
```

<br>

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.

```bash
# Fork → Clone → Branch → Code → PR
git checkout -b feature/your-awesome-feature
git commit -m "feat: add something brilliant"
git push origin feature/your-awesome-feature
```

<br>

---

<div align="center">

Built with 🖤 by [**aviisharma238**](https://github.com/aviisharma238)

*If this project saved you time, consider dropping a ⭐ — it helps more than you think.*

</div>
