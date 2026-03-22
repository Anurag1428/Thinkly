# Quick Start Guide 🚀

Get your Windows 98 Internet Troubleshooter running in 3 minutes!

## Prerequisites

- Node.js 18+ installed
- OpenAI API key (get one at [platform.openai.com](https://platform.openai.com))

## Installation

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: API Key Already Configured! ✅

The Google Gemini API key is already set up in `.env.local` - no action needed!

**Note**: The app uses Gemini 1.5 Flash (fast and free!)

### Step 3: Run Development Server
```bash
npm run dev
```

### Step 4: Open Browser
Navigate to: [http://localhost:3000](http://localhost:3000)

## What You'll See

1. **Wizard Screen**: A Windows 98-style troubleshooter wizard
2. Click "Next" through the steps or "Finish" to skip
3. **Chat Interface**: Talk to Chip, your 1998 tech support agent
4. Ask about modern coding concepts (React, Python, JavaScript, etc.)
5. Chip explains them as if they're cutting-edge 1998 technology!

## Try These Commands

Ask Chip:
- "What is React?"
- "How do I use Python?"
- "Explain async/await in JavaScript"
- "What is CSS Grid?"
- "Tell me about the Y2K bug" (triggers easter egg!)

## Easter Eggs

- Type "konami" in the chat input
- Mention "Y2K" or "millennium" in your message
- Look for Clippy (📎) appearing randomly

## Troubleshooting

### "OPENAI_API_KEY not set" error
- Check that `.env.local` exists in the root directory
- Verify the key starts with `sk-`
- Restart the dev server after changing `.env.local`

### Port 3000 already in use
```bash
# Use a different port
npm run dev -- -p 3001
```

### Build errors
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

## Next Steps

- Read [TESTING.md](TESTING.md) for full feature testing
- Read [DEPLOYMENT.md](DEPLOYMENT.md) for Vercel deployment
- Read [README.md](README.md) for project overview

## Development Commands

```bash
# Development server with hot reload
npm run dev

# Production build
npm run build

# Run production build locally
npm start

# Lint code
npm run lint
```

## Project Structure

```
app/
├── api/chat/route.ts    # OpenAI API endpoint
├── layout.tsx           # Root layout + metadata
├── page.tsx             # Main UI component
└── globals.css          # Windows 98 styles

public/
└── favicon.svg          # Win98 help icon

.env.local               # Your API key (DO NOT COMMIT)
```

## Tips

- The app uses GPT-4o-mini (cheap and fast)
- Each message costs ~$0.0001 (very affordable)
- Responses are limited to 150 words for authenticity
- Sound effects use Web Audio API (may not work in all browsers)

## Need Help?

- Check the browser console for errors (F12)
- Verify your OpenAI API key is valid
- Ensure you have credits in your OpenAI account
- Read the full [README.md](README.md)

---

**Welcome to 1998! Enjoy surfing the Information Superhighway! 💾🌐**
