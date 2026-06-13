# 🎓 AI Study Playground

A Claude-style AI study assistant powered by **free OpenRouter models** — built with Next.js 15, TypeScript, and Tailwind CSS.

## ✨ Features

- 🤖 **AI Chat** — Streaming responses with markdown & code highlighting
- 📚 **Study Modes** — Teacher, Notes, Quiz, Flashcards, Mock Exam, Formula Sheet
- 📄 **PDF Upload** — Upload PDFs and ask the AI questions about them
- 🧠 **6 Free AI Models** — DeepSeek R1, Qwen, Gemini Flash, Mistral, Llama, Phi-3
- 💾 **Chat History** — Persistent storage with localStorage
- 🎨 **Dark/Light Mode** — Full theme support
- ⚙️ **Settings** — Model selector, temperature control, streaming toggle
- 📱 **Responsive** — Works on mobile and desktop

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone <your-repo>
cd ai-study-playground
npm install
```

### 2. Set Up Environment Variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=AI Study Playground
```

**Get your free API key:** [https://openrouter.ai/keys](https://openrouter.ai/keys)

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🌐 Deploy to Vercel

### Option A: Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option B: GitHub → Vercel Dashboard

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repository
4. Add environment variables in Vercel dashboard:
   - `OPENROUTER_API_KEY` = your key
   - `NEXT_PUBLIC_SITE_URL` = your Vercel URL
   - `NEXT_PUBLIC_SITE_NAME` = AI Study Playground
5. Deploy!

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── chat/route.ts        # OpenRouter streaming API
│   │   ├── pdf/route.ts         # PDF text extraction
│   │   └── models/route.ts      # Available models list
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── chat/
│   │   ├── chat-area.tsx        # Main chat container
│   │   ├── chat-header.tsx      # Top bar with model info
│   │   ├── chat-input.tsx       # Input + PDF upload
│   │   ├── message-bubble.tsx   # Individual messages
│   │   └── welcome-screen.tsx   # Empty state
│   ├── layout/
│   │   └── app-shell.tsx        # Two-column layout
│   ├── settings/
│   │   └── settings-modal.tsx   # Settings dialog
│   ├── sidebar/
│   │   └── sidebar.tsx          # Chat history + modes
│   └── ui/
│       └── theme-provider.tsx
├── lib/
│   ├── models.ts                # Free model definitions
│   ├── store.ts                 # Zustand state management
│   ├── study-modes.ts           # Study mode configs & prompts
│   └── utils.ts                 # Helpers
└── types/
    └── index.ts                 # TypeScript types
```

## 🤖 Available Free Models

| Model | Provider | Context | Best For |
|-------|----------|---------|----------|
| DeepSeek R1 | DeepSeek | 64K | Math, Logic, Reasoning |
| Qwen 2.5 72B | Alibaba | 32K | General Study |
| Gemini Flash 1.5 | Google | 1M | Long Documents |
| Mistral 7B | Mistral AI | 32K | European Languages |
| Llama 3.1 8B | Meta | 131K | Everyday Tasks |
| Phi-3 Mini 128K | Microsoft | 128K | Compact & Fast |

## 📚 Study Modes

| Mode | Description |
|------|-------------|
| 💬 Chat | General AI assistant |
| 🎓 Teacher | Step-by-step explanations |
| 📝 Notes | Structured note-taking |
| 🧠 Quiz | Interactive Q&A testing |
| 🃏 Flashcards | Term/definition cards |
| 📋 Mock Exam | Simulated exam conditions |
| 🔢 Formula Sheet | Mathematical references |

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENROUTER_API_KEY` | ✅ Yes | Your OpenRouter API key |
| `NEXT_PUBLIC_SITE_URL` | Optional | Your site URL (for OpenRouter rankings) |
| `NEXT_PUBLIC_SITE_NAME` | Optional | Your app name |

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State:** Zustand (with localStorage persistence)
- **AI:** OpenRouter API (free models)
- **PDF:** pdf-parse
- **Markdown:** react-markdown + rehype-highlight
- **Themes:** next-themes
- **Notifications:** sonner
- **Deployment:** Vercel

## 📝 License

MIT — free to use, modify, and deploy.
