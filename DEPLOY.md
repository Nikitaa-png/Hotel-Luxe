# Deployment Guide

## Vercel

1. Push to GitHub
2. Import project on Vercel
3. Framework preset: Vite
4. Deploy

## Netlify

1. Push to GitHub  
2. New site from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy

## GitHub Pages

Add to `vite.config.js`:

```js
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
})
```

Then:

```bash
npm run build
```

Push `dist` folder or use `gh-pages` package.

## Environment Variables

No environment variables needed. API is public and hardcoded.

For production, consider:
- Adding `.env` for API URL
- Rate limiting awareness
- Error tracking (Sentry)
- Analytics

## Pre-deployment Checklist

- [x] Build runs without errors
- [x] All routes work
- [x] API calls succeed
- [x] Responsive on mobile
- [x] Images load properly
- [x] No console errors
