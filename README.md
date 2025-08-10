# 📜 Random Quotes App

A small full-stack application that shows random quotes from a public API and lets users add their own custom quotes.  
Built with **FastAPI** for the backend and **Vite + React** for the frontend.

---

## ✨ Features

- 🎲 Get a random quote from the quotes API.
- 🖊 Add your own custom quotes.
- 💾 Custom quotes are stored in a local SQLite database.
- 💬 View your custom quotes floating around the screen in a fun animation.
- ❌ Delete custom quotes with one click.
- ✅ Feedback notifications when adding or deleting quotes.

---

## 🛠 Tech Stack

- **Backend:** Python, FastAPI, SQLite3, aiohttp
- **Frontend:** React, Vite, TypeScript, Material UI, Framer Motion
- **Other:** CORS support for local development

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/random-quotes-app.git
cd random-quotes-app
```

### 2. Setup
```bash
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
npm install
npm run dev
```

### 3. Access the app
Backend runs at: http://localhost:8000

Frontend runs at: http://localhost:5173

---

## 📝 How to Use

Open the app in your browser.

Click New Quote to get a fresh random quote from the API.

Click the + button to add your own quote.

Toggle Play to watch your custom quotes float around.

Use the ❌ button to delete quotes you don’t want anymore.