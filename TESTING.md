# Testing Guide

## Manual Testing Checklist

### 1. Initial Load & Wizard
- [ ] Page loads with Windows 98 teal background
- [ ] Wizard appears with blue sidebar and icon
- [ ] "Next" button advances through 4 steps
- [ ] "Back" button works (disabled on first step)
- [ ] "Finish" button starts chat on last step
- [ ] "Cancel" button also starts chat

### 2. Chat Interface
- [ ] Title bar shows "Internet Troubleshooter.exe"
- [ ] Menu bar shows File, Edit, View, Help
- [ ] Status bar shows message count and "Dial-Up 56K"
- [ ] Chat area has Windows 98 scrollbar styling
- [ ] Initial greeting from Chip appears

### 3. Sending Messages
- [ ] Type message and click "Send" button
- [ ] Press Enter to send message
- [ ] User message appears right-aligned with grey background
- [ ] Timestamp shows "Sent via Dial-Up at HH:MM:SS AM/PM"
- [ ] Send button becomes "pressed" (sunken) while loading
- [ ] Input field is disabled while loading

### 4. Loading State
- [ ] "Chip is typing..." appears with blinking cursor
- [ ] Blue progress bar animates (20 segments filling)
- [ ] "Dialing into mainframe..." text shows
- [ ] "Cancel" button appears and works
- [ ] Clicking Cancel stops the request

### 5. AI Response
- [ ] Bot message appears left-aligned with white background
- [ ] Paperclip emoji (📎) shows as avatar
- [ ] Response is in 1998 style (mentions dial-up, floppy disks, etc.)
- [ ] Response ends with "Chip, Microsoft Certified Professional" or similar
- [ ] Timestamp shows correct time

### 6. Easter Eggs

#### Konami Code
- [ ] Type arrow keys: ↑↑↓↓←→←→BA (or just type "konami" in chat)
- [ ] "Developer Mode Activated" modal appears
- [ ] Modal shows secret features list
- [ ] Sound effect plays (ascending tones)
- [ ] "OK" button closes modal

#### Y2K Panic
- [ ] Send message containing "Y2K", "millennium", or "2000"
- [ ] Response starts with "⚠️ Y2K ALERT ⚠️"
- [ ] Response shows extreme panic about computers exploding
- [ ] Still attempts to answer the question

#### Clippy Reference
- [ ] Send multiple messages (10% chance per message)
- [ ] Occasionally paperclip emoji appears instead of robot
- [ ] No functional difference, just visual easter egg

### 7. Sound Effects
- [ ] Click Send: Short beep sound (800Hz, 0.1s)
- [ ] Trigger error: Lower error sound (sawtooth wave)
- [ ] Konami code: Ascending musical notes

### 8. Error Handling

#### Simulate API Error
To test, temporarily break the API:
1. Remove or invalidate `OPENAI_API_KEY` in `.env.local`
2. Restart dev server
3. Send a message

Expected behavior:
- [ ] "Illegal Operation" modal appears automatically
- [ ] Modal shows Windows 98 error styling
- [ ] Red stop icon (🛑) visible
- [ ] Error message mentions "OPENAI.DLL"
- [ ] "Details >>" button expands to show technical details
- [ ] Monospace font shows fake memory addresses
- [ ] "Close" button dismisses modal and resets chat

### 9. Mobile/Responsive (< 640px)

Test by resizing browser or using mobile device:
- [ ] Window becomes full-screen (no borders)
- [ ] Title bar shows "Troubleshooter CE" (shorter)
- [ ] Menu becomes hamburger (☰) button
- [ ] Hamburger menu drops down with File/Edit/View/Help
- [ ] Messages take more width (85% instead of 70%)
- [ ] Input area is sticky at bottom
- [ ] Buttons have larger touch targets (44px min height)
- [ ] Font sizes are slightly larger for readability

### 10. Accessibility
- [ ] Tab key navigates through interactive elements
- [ ] Enter key sends message when input is focused
- [ ] Buttons have visible focus states
- [ ] Screen reader can read messages (test with NVDA/JAWS if available)

### 11. Window Controls (Visual Only)
- [ ] Minimize button (_) visible but non-functional
- [ ] Maximize button (□) visible but non-functional
- [ ] Close button (✕) visible but non-functional
- [ ] All buttons have hover/active states

### 12. Performance
- [ ] Page loads in < 2 seconds
- [ ] Scrolling is smooth
- [ ] No console errors in browser DevTools
- [ ] API responses arrive in < 5 seconds
- [ ] Animations don't cause lag

## Automated Testing Commands

```bash
# Type checking
npx tsc --noEmit

# Linting
npm run lint

# Build test
npm run build

# Check bundle size
npm run build && ls -lh .next/static
```

## API Testing

Test the API route directly:

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {"role": "user", "content": "What is React?"}
    ]
  }'
```

Expected response:
```json
{
  "content": "Ah, React! That's the latest JavaScript library from the cyberspace wizards..."
}
```

## Browser Compatibility

Test in:
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (if on Mac)
- [ ] Mobile Safari (iOS)
- [ ] Mobile Chrome (Android)

## Known Limitations

- Window control buttons (minimize/maximize/close) are decorative only
- Menu items don't have dropdown functionality (except mobile hamburger)
- Toolbar buttons (Back/Forward/Stop/Refresh) are visual only
- Address bar is read-only
- No actual dial-up connection required 😄

## Reporting Issues

If you find bugs:
1. Check browser console for errors
2. Verify OpenAI API key is set correctly
3. Try clearing browser cache
4. Test in incognito/private mode
5. Check network tab for failed requests

---

*Testing completed? You're now a Microsoft Certified Professional! 💾*
