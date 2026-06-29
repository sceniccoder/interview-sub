# MR INTERASSISST

Mr Interassisst is a premium, voice-powered MERN stack interview simulator MVP. Candidates interact naturally with an AI Recruiter speaking domain-specific technical and behavioral questions, receiving a visual feedback scorecard upon completion.

---

## 🌟 Key Features

- **Apple + OpenAI Aesthetics**: An immersive dark-themed interface built with glassmorphism, responsive waveforms, and custom micro-animations.
- **Natural Voice Dialog Loop**: Hands-free practice using the standard browser Web Speech API (SpeechRecognition & SpeechSynthesis).
- **Audio-Reactive Waveform**: Interactive canvas drawing frequency outputs of the candidate's voice via Web Audio API analysers.
- **Structured Scoring Report**: Immediate performance analytical cards grading communication, confidence, and domain competence alongside strengths, weaknesses, and improvement lists.
- **Zero-Config Fallback Mode**: Run and test the application instantly without OpenAI credentials using the keyword-aware Mock Recruiter engine.

---

## 🛠️ Tech Stack

- **Frontend**: React.js (Vite), Tailwind CSS, Framer Motion, React Router v6, React Query, Axios.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB, Mongoose.
- **Authentication**: JWT, Bcrypt.
- **Voice APIs**: Web Speech API (`webkitSpeechRecognition` & `SpeechSynthesis`).

---

## 📂 Folder Structure

```
├── /client                 # Frontend React Application
│   ├── /src
│   │   ├── /assets
│   │   ├── /components     # Navbar, Waveform, Avatar, Bubbles, Progress, etc.
│   │   ├── /context        # AuthContext.jsx
│   │   ├── /hooks          # useVoice.js (Web Speech Wrapper)
│   │   ├── /pages          # LandingPage, LoginPage, RegisterPage, Dashboard, etc.
│   │   ├── /services       # api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── /server                 # Backend Express Server
│   ├── /config             # db.js
│   ├── /controllers        # auth.controller.js, interview.controller.js
│   ├── /middleware         # auth.middleware.js
│   ├── /models             # user.model.js, interview.model.js
│   ├── /routes             # auth.routes.js, interview.routes.js
│   ├── /services           # openai.service.js
│   ├── /tests              # openai.test.js
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
├── docker-compose.yml
└── README.md (MR INTERASSISST)
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18 or later
- **MongoDB**: Installed locally or a MongoDB Atlas connection string
- **Browser**: Google Chrome, Microsoft Edge, or Safari (Required for Web Speech API support)

---

### Method A: Local Setup (Recommended for Dev)

#### 1. Setup Backend Server

1. Open your terminal and navigate to the `/server` directory:
   ```bash
   cd server
   ```
2. Install server dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in `/server` containing:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/mr-interassisst
   JWT_SECRET=supersecret123changeinproduction
   CLIENT_URL=http://localhost:5173
   
   # Optional: Add key to enable OpenAI GPT-3.5 evaluations.
   # Leave empty to utilize the local Mock Recruiter fallback.
   OPENAI_API_KEY=
   ```
4. Start the server in development mode:
   ```bash
   npm run dev
   ```
   *The server runs on http://localhost:5000.*

#### 2. Setup Frontend Client

1. Open a new terminal and navigate to the `/client` directory:
   ```bash
   cd client
   ```
2. Install client dependencies:
   ```bash
   npm install
   ```
3. Boot the Vite development server:
   ```bash
   npm run dev
   ```
   *The Vite client runs on http://localhost:5173.*

---

### Method B: Docker Compose Setup (Portable)

You can run the complete stack including MongoDB using Docker:

1. In the root directory, create a `.env` file (or let it run with default env variables inside `docker-compose.yml`):
2. Build and launch the containers:
   ```bash
   docker-compose up --build
   ```
3. Access the application on **http://localhost** (port 80).

---

## 🧪 Verification & Testing

Verify that your OpenAI configurations or Mock fallback rules work directly by running our CLI test runner:

1. Navigate to `/server`:
   ```bash
   cd server
   ```
2. Execute the test command:
   ```bash
   node tests/openai.test.js
   ```

---

## 🔒 Security & Browser Speech Requirements

> [!WARNING]
> **Browser Microphone Access**: Browsers restrict microphone access to secure origins. 
> - For **development**, `http://localhost` is treated as a secure origin and works out-of-the-box.
> - For **deployment/staging**, you must serve the application over **HTTPS** (e.g. Vercel SSL, Cloudflare SSL), otherwise browser SpeechRecognition will be rejected.
