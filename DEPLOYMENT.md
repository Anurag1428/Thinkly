# Deployment Guide

## Environment Variables

Before deploying, ensure you have your OpenAI API key ready.

### Local Development

1. Copy `.env.local` and add your key:
```
OPENAI_API_KEY=sk-your-actual-key-here
```

2. Never commit `.env.local` to git (already in .gitignore)

### Vercel Deployment

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit: Windows 98 Internet Troubleshooter"
git branch -M main
git remote add origin your-repo-url
git push -u origin main
```

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

3. **Add Environment Variable**:
   - In Vercel dashboard, go to Settings → Environment Variables
   - Add: `OPENAI_API_KEY` = `sk-your-key-here`
   - Apply to: Production, Preview, and Development

4. **Deploy**:
   - Click "Deploy"
   - Wait for build to complete
   - Your app will be live at `your-project.vercel.app`

## Testing Before Deployment

Run these commands to ensure everything works:

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production (test for errors)
npm run build

# Run production build locally
npm start
```

## Troubleshooting

### "OPENAI_API_KEY not set" error
- Verify the environment variable is set in Vercel dashboard
- Redeploy after adding the variable

### API rate limits
- GPT-4o-mini has generous rate limits
- Consider adding rate limiting for production use

### Build errors
- Ensure all dependencies are in package.json
- Check Node.js version (18+ recommended)

## Performance Tips

- The app uses Edge Runtime for fast API responses
- 98.css is lightweight (~5KB)
- Consider adding caching for repeated queries

## Security Notes

- Never expose your OpenAI API key in client-side code
- The API route is server-side only (secure)
- Consider adding authentication for production use
- Rate limiting recommended for public deployments

---

Need help? Contact Chip at chipsoft1998@example.com 💾
