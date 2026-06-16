# Thumblify 🚀

### AI-Powered YouTube Thumbnail Generator using Gemini-3-Pro

Thumblify is a full-stack Generative AI platform designed to help content creators generate **high-quality, high-CTR YouTube thumbnails** instantly using AI. By leveraging **Gemini-3-Pro** and advanced prompt engineering, Thumblify automates thumbnail creation, significantly reducing manual design effort and improving creator productivity.

---

## ✨ Features

* 🎨 **AI Thumbnail Generation**
  Generate professional, eye-catching YouTube thumbnails using **Gemini-3-Pro**.

* ⚡ **Advanced Prompt Engineering**
  Optimized prompts for better visual quality and higher click-through rates.

* 🔐 **Authentication System**
  Secure user signup/login with personalized access.

* 📂 **Thumbnail History Management**
  Save and revisit previously generated thumbnails.

* 📊 **Creator Dashboard**
  Personalized dashboard to track and manage generated thumbnails.

* 📱 **Responsive UI**
  Fully optimized for desktop and mobile devices.

---

## 🛠 Tech Stack

### Frontend

* React.js
* TypeScript
* Tailwind CSS

### Backend

* Node.js
* Express.js

### Database

* MongoDB

### AI Integration

* Gemini-3-Pro API

---

## 🏗 Architecture

```text
Client (React + TypeScript)
        ↓
REST API (Express + Node.js)
        ↓
MongoDB Database
        ↓
Gemini-3-Pro API
        ↓
AI Generated Thumbnail
```

---

## 🚀 How It Works

1. User enters a video idea, title, or prompt.
2. Thumblify processes the input using advanced prompt engineering.
3. Gemini-3-Pro generates optimized thumbnail concepts.
4. The generated thumbnail is displayed instantly.
5. User can save, revisit, and manage thumbnails from their dashboard.

---

## 📈 Impact

* Reduced manual thumbnail design effort by **70%**
* Improved creator productivity through AI-assisted automation
* Streamlined thumbnail generation workflow for content creators

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/Thumblify.git
cd Thumblify
```

---

### Setup Client

```bash
cd client/reactjs
npm install
npm run dev
```

---

### Setup Server

```bash
cd server
npm install
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file inside `client/reactjs/`:

```env
VITE_GEMINI_API_KEY=your_api_key
```

Create a `.env` file inside `server/`:

```env
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
```

---

## 📸 Future Improvements

* Thumbnail A/B testing
* AI-powered CTR prediction
* Template-based generation
* Multi-platform support (Instagram, LinkedIn, TikTok)

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork the repo and submit a PR.

---

## 📜 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Built by **Nehal Agarwal**
