# Windows 98 Internet Troubleshooter 🖥️

A nostalgic Windows 98 chatbot that treats modern coding concepts (React, JavaScript, Python, CSS) like cutting-edge 1998 technology. Built with Next.js 14, TypeScript, Tailwind CSS, 98.css, and OpenAI GPT-4o-mini.

## Features

- **Authentic Windows 98 UI**: Pixel-perfect recreation using 98.css library
- **AI-Powered Chat**: Talk to "Chip", your 1998 tech support agent
- **Easter Eggs**: Konami code, Y2K panic mode, Clippy references
- **Retro Sound Effects**: Dial-up beeps and error sounds using Web Audio API
- **Responsive Design**: Transforms into Pocket PC interface on mobile
- **Working Wizard**: Multi-step troubleshooter wizard on startup

## Setup

1. **Install dependencies**:
```bash
npm install
```

2. **Set up Google Gemini API key**:
   - The API key is already configured in `.env.local`
   - Using Gemini 1.5 Flash model (fast and free!)

3. **Run development server**:
```bash
npm run dev
```

4. **Open browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add `GEMINI_API_KEY` environment variable in Vercel dashboard
4. Deploy!

The `vercel.json` configuration is already set up for serverless deployment.

## Easter Eggs

- **Konami Code**: Type arrow keys (↑↑↓↓←→←→BA) or just type "konami" in chat
- **Y2K Panic**: Mention "Y2K", "millennium", or "2000" to trigger panic mode
- **Clippy**: 10% chance of Clippy appearing instead of robot avatar

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- 98.css (Windows 98 UI library)
- Google Gemini 1.5 Flash API (free!)
- Web Audio API (sound effects)

## Project Structure

```
app/
├── api/chat/route.ts    # OpenAI API integration
├── layout.tsx           # Root layout with metadata
├── page.tsx             # Main UI component
└── globals.css          # Custom Win98 styles
```

## License

MIT - Built with nostalgia for the Information Superhighway era 💾

---

*© 1998 Chipsoft. Microsoft Certified Professional.*
