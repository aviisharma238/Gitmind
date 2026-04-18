<div align="center">

# 🧠 Gitmind (GitHub Agent)

**A Browser-Native, Serverless AI GitHub Assistant built on Next.js 16**

![Next.js](https://img.shields.io/badge/Next.js-16+-black)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20&%20Firestore-yellow)
![Architecture](https://img.shields.io/badge/Architecture-Serverless-blue)

Gitmind allows you to execute Git workflows, push files, manage repositories, and write code entirely from a glassmorphism browser terminal. **Your credentials never leave your local environment.**

</div>

---

## ✨ Features

- **Conversational Git Actions:** Just ask to list your repos, delete a project, or open an issue. The AI Agent automates the API calls in real-time.
- **Smart Directory Push:** Upload massive files/directories locally and drag them into the chat window. The agent seamlessly batches and pushes them to GitHub securely using Base64 API blobs without needing a local Git CLI.
- **Cloud Credential Synchronization:** Log in with Google via Firebase Auth. Your GitHub PATs and LLM (Groq) API keys are symmetrically encrypted and synced across all your devices securely via Firestore.
- **Glassmorphism UI:** Stunning reactive dot-matrix aesthetic mimicking modern hacker terminals.

## 🛠 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Vanilla CSS (Glassmorphism + Variable Fonts)
- **Database / Auth:** Firebase (Google Auth, Cloud Firestore)
- **APIs:** GitHub REST API v3, GROQ Inference

## 🚀 Quick Start (Local Setup)

Because Gitmind is serverless, you need to supply your own Firebase and API tokens to use it.

### 1. Clone the repository
```bash
git clone https://github.com/aviisharma238/Gitmind.git
cd Gitmind
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a file named `.env.local` in the root of your project:
```env
NEXT_PUBLIC_FIREBASE_API_KEY="your_api_key"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your_firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your_project_id"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your_firebasestorage.app"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your_messaging_id"
NEXT_PUBLIC_FIREBASE_APP_ID="your_app_id"
```

### 4. Run the Dev Server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser! Head to the `/auth` page to log in via Google and insert your GitHub Personal Access Token.

## 💡 How it works under the hood
The `app/chat/page.js` utilizes an intelligent Intent Parser. It streams completions from the LLM, reads whether you intend to perform an action (like `get_repo` or `push_files`), pauses the stream, executes the authenticated fetch request to GitHub directly from your browser, and injects the live context back into the conversation trace. 

*Built natively for the browser. No intermediate servers store your plaintext keys.*
