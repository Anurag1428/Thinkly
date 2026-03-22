# Troubleshooting Guide

Common issues and solutions for the Windows 98 Internet Troubleshooter.

---

## Installation Issues

### "npm install" fails

**Problem**: Dependencies won't install

**Solutions**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Node version too old

**Problem**: "Error: The engine 'node' is incompatible"

**Solution**: Upgrade to Node.js 18 or higher
```bash
# Check current version
node --version

# Download latest from nodejs.org
# Or use nvm:
nvm install 18
nvm use 18
```

---

## API Issues

### "OPENAI_API_KEY not set" error

**Problem**: Environment variable not found

**Solutions**:

1. **Check `.env.local` exists**:
```bash
ls -la .env.local
```

2. **Verify format** (no quotes, no spaces):
```env
OPENAI_API_KEY=sk-proj-abc123...
```

3. **Restart dev server**:
```bash
# Stop server (Ctrl+C)
npm run dev
```

4. **Check file location**: Must be in project root, not in `app/` folder

### "Invalid API key" error

**Problem**: OpenAI rejects the key

**Solutions**:

1. **Verify key is active**: Check [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. **Check for extra spaces**: Key should start with `sk-` with no spaces
3. **Regenerate key**: Create a new key if old one expired
4. **Check billing**: Ensure OpenAI account has credits

### "Rate limit exceeded" error

**Problem**: Too many requests to OpenAI

**Solutions**:

1. **Wait 60 seconds** and try again
2. **Upgrade OpenAI plan**: Free tier has strict limits
3. **Add rate limiting**: Implement request throttling in production

### API requests timeout

**Problem**: Responses take too long or never arrive

**Solutions**:

1. **Check internet connection**
2. **Verify OpenAI status**: [status.openai.com](https://status.openai.com)
3. **Increase timeout** in `app/api/chat/route.ts`:
```typescript
// Add timeout to fetch
signal: AbortSignal.timeout(30000) // 30 seconds
```

---

## Build Issues

### "npm run build" fails

**Problem**: Build errors during compilation

**Solutions**:

1. **Check TypeScript errors**:
```bash
npx tsc --noEmit
```

2. **Clear Next.js cache**:
```bash
rm -rf .next
npm run build
```

3. **Check for syntax errors** in browser console

### "Module not found" error

**Problem**: Import paths are wrong

**Solutions**:

1. **Check file paths**: Use relative paths (`./` or `../`)
2. **Verify file exists**: Check spelling and case sensitivity
3. **Restart dev server**: Sometimes hot reload fails

---

## Runtime Issues

### Chat doesn't load

**Problem**: Blank screen or stuck on wizard

**Solutions**:

1. **Check browser console** (F12) for errors
2. **Clear browser cache**: Hard refresh (Ctrl+Shift+R)
3. **Try incognito mode**: Rules out extension conflicts
4. **Check JavaScript is enabled**

### Messages don't send

**Problem**: Clicking "Send" does nothing

**Solutions**:

1. **Check API key is set** (see above)
2. **Open Network tab** (F12) and look for failed requests
3. **Check browser console** for JavaScript errors
4. **Verify input isn't empty**: Type something first

### Loading state never ends

**Problem**: "Chip is typing..." forever

**Solutions**:

1. **Click "Cancel" button** to abort request
2. **Check API key** is valid
3. **Check OpenAI status**: May be down
4. **Refresh page** and try again

### Sound effects don't play

**Problem**: No beeps or tones

**Solutions**:

1. **Check browser volume**: Not muted
2. **Check browser permissions**: Some browsers block autoplay
3. **Try user interaction first**: Click something before sounds play
4. **Check browser support**: Safari may need fallback
5. **Open console**: Look for Web Audio API errors

---

## UI Issues

### Styles look broken

**Problem**: UI doesn't look like Windows 98

**Solutions**:

1. **Check 98.css loaded**: Look in Network tab for `98.css`
2. **Clear browser cache**: Hard refresh (Ctrl+Shift+R)
3. **Check CSS import** in `app/layout.tsx`:
```typescript
import "98.css";
import "./globals.css";
```

### Scrollbar doesn't work

**Problem**: Can't scroll messages

**Solutions**:

1. **Check browser**: Webkit scrollbar styles only work in Chrome/Safari
2. **Use mouse wheel**: Should still work
3. **Check overflow**: Ensure `overflow-y: auto` is set

### Mobile layout broken

**Problem**: Doesn't look right on phone

**Solutions**:

1. **Check viewport meta tag** in `app/layout.tsx`:
```html
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

2. **Test responsive design**: Resize browser to < 640px
3. **Clear mobile browser cache**

---

## Easter Egg Issues

### Konami code doesn't work

**Problem**: Typing arrow keys does nothing

**Solutions**:

1. **Use actual arrow keys**: ↑↑↓↓←→←→BA
2. **Or type "konami"** in the chat input (easier)
3. **Check keyboard focus**: Click on page first
4. **Check browser console**: Look for errors

### Y2K panic doesn't trigger

**Problem**: Mentioning Y2K doesn't cause panic

**Solutions**:

1. **Check spelling**: Must include "Y2K", "millennium", or "2000"
2. **Wait for response**: Panic is in AI response, not immediate
3. **Check API is working**: Try a normal message first

### Clippy doesn't appear

**Problem**: Never see paperclip emoji

**Solutions**:

1. **It's random**: Only 10% chance per message
2. **Send more messages**: Try 10-20 messages
3. **Check emoji support**: Browser must support 📎 emoji

---

## Deployment Issues

### Vercel build fails

**Problem**: Deployment errors on Vercel

**Solutions**:

1. **Check build locally first**:
```bash
npm run build
```

2. **Verify Node version**: Set to 18.x in Vercel settings
3. **Check environment variables**: `OPENAI_API_KEY` must be set
4. **Check build logs**: Look for specific error messages

### Environment variables not working on Vercel

**Problem**: "OPENAI_API_KEY not set" in production

**Solutions**:

1. **Add in Vercel dashboard**:
   - Go to Settings → Environment Variables
   - Add `OPENAI_API_KEY` = `sk-your-key`
   - Apply to: Production, Preview, Development

2. **Redeploy**: Changes require new deployment

3. **Check variable name**: Must be exactly `OPENAI_API_KEY`

### API routes return 404

**Problem**: `/api/chat` not found

**Solutions**:

1. **Check file location**: Must be `app/api/chat/route.ts`
2. **Verify export**: Must export `POST` function
3. **Check Vercel logs**: Look for serverless function errors

---

## Performance Issues

### App loads slowly

**Problem**: Takes > 5 seconds to load

**Solutions**:

1. **Check internet speed**: Run speed test
2. **Check bundle size**: Should be ~92KB
3. **Enable caching**: Add cache headers
4. **Use CDN**: Vercel does this automatically

### Messages take too long

**Problem**: AI responses are slow

**Solutions**:

1. **Normal**: GPT-4o-mini takes 2-5 seconds
2. **Check OpenAI status**: May be experiencing delays
3. **Reduce max_tokens**: Lower from 300 to 150 in `route.ts`
4. **Use streaming**: Implement streaming responses (advanced)

---

## Browser-Specific Issues

### Safari issues

**Problem**: Features don't work in Safari

**Solutions**:

1. **Web Audio API**: May need user interaction first
2. **Scrollbar styles**: Won't look exactly like Chrome
3. **Update Safari**: Use latest version

### Firefox issues

**Problem**: Styles look different

**Solutions**:

1. **Scrollbar styles**: Firefox uses different syntax
2. **Check for console errors**: May need polyfills
3. **Test in Chrome**: Verify it's browser-specific

### Mobile browser issues

**Problem**: Doesn't work on phone

**Solutions**:

1. **Check viewport**: Ensure responsive design works
2. **Test touch events**: Buttons should be 44px min
3. **Check mobile browser console**: Use remote debugging

---

## Development Issues

### Hot reload not working

**Problem**: Changes don't appear without refresh

**Solutions**:

1. **Restart dev server**:
```bash
# Stop (Ctrl+C)
npm run dev
```

2. **Clear .next folder**:
```bash
rm -rf .next
```

3. **Check file watcher limits** (Linux):
```bash
echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
```

### TypeScript errors

**Problem**: Red squiggly lines in editor

**Solutions**:

1. **Check types are installed**:
```bash
npm install --save-dev @types/node @types/react @types/react-dom
```

2. **Restart TypeScript server**: In VS Code, Cmd+Shift+P → "Restart TS Server"

3. **Check tsconfig.json**: Ensure proper configuration

---

## Getting Help

If none of these solutions work:

1. **Check browser console** (F12) for specific errors
2. **Check Vercel logs** (if deployed)
3. **Verify all files match** the project structure
4. **Try fresh install**:
```bash
rm -rf node_modules .next package-lock.json
npm install
npm run dev
```

5. **Check OpenAI documentation**: [platform.openai.com/docs](https://platform.openai.com/docs)

---

## Emergency Reset

If everything is broken:

```bash
# Nuclear option: start fresh
rm -rf node_modules .next package-lock.json .env.local
npm install
# Re-add API key to .env.local
npm run dev
```

---

## Still Having Issues?

- Read [QUICKSTART.md](QUICKSTART.md) for setup steps
- Read [TESTING.md](TESTING.md) for testing checklist
- Check [PROJECT_STATUS.md](PROJECT_STATUS.md) for build verification
- Verify Node.js version: `node --version` (should be 18+)
- Verify npm version: `npm --version` (should be 9+)

---

*Remember: Even in 1998, we had to reboot Windows sometimes! 💾*
