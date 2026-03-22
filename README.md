# 🖥️ Windows 98 Internet Troubleshooter

A nostalgic Windows 98-themed chatbot that explains modern programming concepts (React, JavaScript, Python, CSS, Git) as if it's 1998. Meet Chip, your Windows 98-certified tech support agent!

![Windows 98 Troubleshooter](https://img.shields.io/badge/Windows-98-008080?style=for-the-badge&logo=windows95&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

## ✨ Features

- **Authentic Windows 98 UI** - Pixel-perfect recreation using 98.css
- **Nostalgic Tech Support** - Chip explains modern tech using 1998 terminology
- **Easter Eggs** - Konami code, Y2K panic mode, and Clippy references
- **Sound Effects** - Retro beeps and error sounds using Web Audio API
- **Fully Responsive** - Transforms into Pocket PC interface on mobile
- **Troubleshooter Wizard** - Multi-step wizard on startup

## 🚀 Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first styling
- **98.css** - Windows 98 UI components
- **Web Audio API** - Retro sound effects

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎮 Try These Commands

Ask Chip about:
- "What is React?"
- "Help me with JavaScript"
- "CSS problems"
- "Python help"
- "Git issues"
- "Tell me about Y2K" (triggers easter egg!)
- Type "konami" in chat for a secret

## 🎨 Features in Detail

### Windows 98 UI
- Classic grey (#c0c0c0) background with beveled borders
- Blue gradient title bar
- Windows 98 scrollbars
- Status bar with connection info
- Menu bar and toolbar

### Chat Interface
- User messages: Right-aligned with grey background
- Bot messages: Left-aligned with Clippy avatar
- Timestamps: "Sent via Dial-Up at HH:MM:SS"
- Loading states with retro progress bar

### Easter Eggs
- **Konami Code**: Type "konami" in chat
- **Y2K Panic**: Mention "Y2K" or "2000"
- **Clippy**: Random paperclip avatar appearances

### Sound Effects
- Message send: 800Hz beep
- Error: Sawtooth wave error sound
- Konami code: Ascending musical notes

## 📱 Mobile Support

On screens < 640px, the UI transforms into a Pocket PC interface:
- Full-screen window
- Hamburger menu
- Larger touch targets (44px min)
- Sticky input at bottom

## 🏗️ Project Structure

```
├── app/
│   ├── api/chat/route.ts    # Hardcoded AI responses
│   ├── layout.tsx           # Root layout + metadata
│   ├── page.tsx             # Main UI component
│   └── globals.css          # Windows 98 styles
├── public/
│   └── favicon.svg          # Win98 help icon
├── package.json
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## 🚢 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to [Vercel](https://vercel.com)
3. Deploy!

No environment variables needed - responses are hardcoded.

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Topics Chip Can Help With

- **React** - Components, state, props, hooks
- **JavaScript** - Async/await, promises, ES6+
- **CSS** - Flexbox, Grid, box-sizing
- **Python** - Indentation, list comprehensions, debugging
- **Git** - Commits, branches, merge conflicts
- **Debugging** - Error handling, console logs

## 🤖 How It Works

Chip detects keywords in your message and responds with detailed, 1998-themed technical advice. All responses are hardcoded for instant delivery and zero API costs!

## 📝 License

MIT License - Built with nostalgia for the Information Superhighway era.

## 🙏 Credits

- **98.css** by Jordan Scales - Windows 98 UI components
- **Next.js** by Vercel - React framework
- **Inspiration** - Windows 98, Clippy, and the dial-up era

---

**© 1998 Chipsoft. Microsoft Certified Professional.** 💾

*Surfing the Information Superhighway since 1998!*
