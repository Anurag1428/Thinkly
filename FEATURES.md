# Complete Feature List

## Core Features

### 1. Authentic Windows 98 UI
- Pixel-perfect recreation using 98.css library
- Classic grey (#c0c0c0) background with beveled borders
- Blue gradient title bar (#000080 to #1084d0)
- Windows 98 scrollbars with grey track and beveled thumb
- Status bar with sunken cells
- Menu bar (File, Edit, View, Help)
- Window control buttons (minimize, maximize, close)
- No rounded corners - pure 90s aesthetic

### 2. AI-Powered Chat
- OpenAI GPT-4o-mini integration
- "Chip" - your 1998 Microsoft Certified Professional
- Explains modern concepts (React, Python, JavaScript, CSS) as 1998 technology
- Uses period-appropriate slang:
  - "Information superhighway"
  - "Surfing the web"
  - "Cyberspace"
  - "Dial-up connection"
  - "Floppy disk storage"
- Responses limited to 150 words for authenticity
- Temperature: 0.9 for creative, enthusiastic responses

### 3. Troubleshooter Wizard
- Multi-step wizard on initial load
- 4 steps with progress indicators
- Blue sidebar with gradient background
- Step 1: Welcome screen
- Step 2: Hardware detection (fake scan)
- Step 3: Mainframe connection
- Step 4: Ready to chat
- Navigation: Next, Back, Finish, Cancel buttons

### 4. Message Display
- User messages: Right-aligned, grey background, beveled border
- Bot messages: Left-aligned, white background, flat border
- Avatars: 📎 (Clippy) for bot, 👤 for user
- Timestamps: "Sent via Dial-Up at HH:MM:SS AM/PM"
- Auto-scroll to latest message
- Windows 98 scrollbar styling

### 5. Loading States
- "Chip is typing..." with blinking cursor
- Retro progress bar (20 blue segments)
- "Dialing into mainframe at 56.6kbps..." text
- Cancel button to abort request
- Disabled input field (greyed out)
- Sunken "Send" button appearance

### 6. Sound Effects (Web Audio API)
- Message send: 800Hz beep, 0.08s duration
- Error: Dual-tone sawtooth wave (220Hz + 180Hz)
- Konami code: Ascending musical scale (5 notes)
- All sounds at 15% volume to avoid annoyance

### 7. Error Handling
- "Illegal Operation" modal (Windows 98 style)
- Red stop icon (🛑)
- Fake memory addresses and error codes
- "Details >>" expandable section
- Monospace technical details
- "Close" button to dismiss and reset

## Easter Eggs

### 1. Konami Code
- Trigger: Type ↑↑↓↓←→←→BA or just "konami" in chat
- Effect: "Developer Mode Activated" modal
- Shows secret features:
  - Turbo Dial-Up (128K!)
  - Y2K Protection OFF
  - NetScape Navigator 5.0 Beta
  - Unlimited floppy disk writes
- Plays ascending musical tones

### 2. Y2K Panic Mode
- Trigger: Mention "Y2K", "millennium", "2000", or "year 2000"
- Effect: Response starts with "⚠️ Y2K ALERT ⚠️"
- Chip panics about:
  - Computers exploding
  - Banks collapsing
  - Planes falling from sky
  - Need to stockpile canned goods
- Still attempts to answer the question

### 3. Clippy Reference
- 10% random chance per bot message
- Paperclip emoji (📎) appears as avatar
- Text: "It looks like you're trying to [intent]. Would you like help?"
- Pure visual easter egg, no functional change

## Responsive Design

### Desktop (≥640px)
- Centered window with max-width 672px
- Full menu bar visible
- Toolbar with text labels
- Standard button sizes
- 70% max-width for messages

### Mobile/Pocket PC (<640px)
- Full-screen window (no borders)
- Title bar shows "Troubleshooter CE"
- Hamburger menu (☰) for File/Edit/View/Help
- Larger touch targets (44px min height)
- Sticky input at bottom
- 85% max-width for messages
- Larger fonts (13px vs 11px)
- Simplified wizard sidebar (horizontal layout)

## Accessibility

- Keyboard navigation (Tab to move between elements)
- Enter key to send messages
- Visible focus states on buttons
- Aria-labels on interactive elements
- Semantic HTML structure
- High contrast text (black on white/grey)
- No reliance on color alone for information

## Technical Features

### API Route (`/api/chat`)
- Edge runtime for fast responses
- Streaming disabled (complete responses only)
- Error handling for network failures
- AbortController support for cancellation
- Y2K detection in user messages
- System prompt injection for context

### State Management
- React hooks (useState, useRef, useEffect, useCallback)
- Message history stored in state
- Loading state with abort controller
- Modal state (error, devmode, null)
- Screen state (wizard, chat)
- Mobile detection with resize listener

### Performance
- Lazy loading of messages
- Efficient re-renders with useCallback
- Auto-scroll only when needed
- Minimal bundle size (~92KB first load)
- Edge runtime for API (no cold starts)

## UI Components

### Window Chrome
- Title bar with gradient
- Window control buttons (decorative)
- Menu bar (File, Edit, View, Help)
- Toolbar (Back, Forward, Stop, Refresh, Home)
- Address bar (read-only, shows "http://microsoft.com/support")
- Status bar (3 cells: status, message count, connection)

### Chat Area
- Scrollable message container
- Windows 98 scrollbar styling
- Message bubbles with timestamps
- Avatar icons
- Loading indicator
- Empty state (wizard)

### Input Area
- Sunken text input (Notepad style)
- Send button with beveled edges
- Active state (pressed appearance)
- Disabled state (greyed out)
- Keyboard support (Enter to send)

### Modals
- Illegal Operation error dialog
- Developer Mode easter egg
- Centered with backdrop
- Drop shadow (2px grey offset)
- Draggable title bar (visual only)

## Styling Details

### Colors
- Background: #c0c0c0 (Win98 grey)
- Desktop: #008080 (teal)
- Title bar: #000080 to #1084d0 (blue gradient)
- Text: #000000 (black)
- Disabled: #808080 (grey)
- Highlight: #ffffff (white)
- Shadow: #808080 (dark grey)

### Borders
- Raised: 2px white top/left, 2px grey bottom/right
- Sunken: 2px grey top/left, 2px white bottom/right
- Flat: 1px solid #808080

### Fonts
- Primary: "MS Sans Serif", Arial, sans-serif
- Size: 11px (desktop), 13px (mobile)
- Monospace: For error details

### Animations
- Cursor blink: 0.8s step-start infinite
- Progress bar: 120ms per segment
- Smooth scroll: behavior: smooth

## Browser Support

- Chrome/Edge (Chromium): Full support
- Firefox: Full support
- Safari: Full support (may need Web Audio API fallback)
- Mobile Safari: Full support
- Mobile Chrome: Full support
- IE11: Not supported (Next.js 14 requirement)

## Environment Variables

- `OPENAI_API_KEY`: Required for AI chat functionality
- Set in `.env.local` for development
- Set in Vercel dashboard for production

## Deployment

- Vercel: Recommended (serverless functions)
- Netlify: Supported (with Next.js plugin)
- Self-hosted: Requires Node.js 18+
- Docker: Can be containerized

## File Structure

```
app/
├── api/
│   └── chat/
│       └── route.ts          # OpenAI API integration
├── layout.tsx                # Root layout + metadata
├── page.tsx                  # Main UI (1000+ lines)
└── globals.css               # Custom Win98 styles

public/
└── favicon.svg               # Win98 help icon

.env.local                    # API key (gitignored)
.gitignore                    # Git ignore rules
next.config.mjs               # Next.js config
package.json                  # Dependencies
README.md                     # Project overview
QUICKSTART.md                 # Quick start guide
DEPLOYMENT.md                 # Deployment guide
TESTING.md                    # Testing checklist
FEATURES.md                   # This file
```

## Dependencies

### Production
- next: 14.2.3
- react: ^18
- react-dom: ^18
- 98.css: ^0.1.19

### Development
- typescript: ^5
- @types/node: ^20
- @types/react: ^18
- @types/react-dom: ^18
- tailwindcss: ^3.3.0
- autoprefixer: ^10.0.1
- postcss: ^8
- eslint: ^8
- eslint-config-next: 14.2.3

## Future Enhancement Ideas

- [ ] Actual menu dropdowns (File → Exit)
- [ ] Close button confirmation dialog
- [ ] Draggable window
- [ ] Multiple chat sessions (tabs)
- [ ] Save chat history to localStorage
- [ ] Export chat as .txt file
- [ ] More easter eggs (Blue Screen of Death?)
- [ ] Sound toggle button
- [ ] Theme switcher (Win95, Win3.1, WinXP)
- [ ] Animated Clippy sprite
- [ ] Fake "dial-up" connection animation
- [ ] More 1998 references (Netscape, AltaVista, etc.)

---

**Total Lines of Code**: ~1,500+
**Development Time**: ~8 hours
**Nostalgia Level**: 💯

*© 1998 Chipsoft. All rights reserved. Microsoft Certified Professional.*
