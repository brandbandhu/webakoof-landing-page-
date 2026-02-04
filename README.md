# Webakoof Landing Page – Valentine's Offer

A single-page, high-conversion landing page for **Webakoof** (web development agency) with a Valentine's theme.

## Tech Stack

- **Next.js** (App Router)
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React** (icons)

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

### Phone / WhatsApp

In `app/page.tsx`, update:

- `WHATSAPP_NUMBER` – digits only, e.g. `919876543210`
- `PHONE_DISPLAY` – how the number appears, e.g. `+91 98765 43210`

### Portfolio Images

1. Add your images to the `public` folder.
2. Name them `portfolio-1.jpg`, `portfolio-2.jpg`, `portfolio-3.jpg` (and optionally 4–6).
3. In `app/page.tsx`, update the `PortfolioCard` component to render an `<img>` (or Next.js `Image`) with `src={/portfolio-${index}.jpg}` when the file exists; keep the current placeholder when it doesn’t.

## Build

```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)

This project is configured for deployment on **Vercel**, the recommended platform for Next.js applications.

**📖 For detailed step-by-step instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)**

#### Quick Deploy (5 Steps)

1. **Test build locally:**
   ```bash
   npm run build
   npm start
   ```

2. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

3. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com) → Sign up/Login
   - Click "Add New Project" → Import your repository
   - Click "Deploy" (Vercel auto-detects Next.js)

4. **Your site is live!** 🎉
   - Get URL: `https://your-project.vercel.app`

5. **Connect domain** (optional):
   - Settings → Domains → Add domain
   - Configure DNS at your registrar

#### Deploy via Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

**Advantages of Vercel:**
- ✅ Free tier available
- ✅ Automatic SSL certificates
- ✅ Global CDN
- ✅ Automatic deployments on git push
- ✅ Preview deployments for branches
- ✅ Zero server management

### Pre-Deployment Checklist

- [ ] Test production build locally: `npm run build && npm start`
- [ ] Verify all images are in `/public` folder
- [ ] Check form links are correct
- [ ] Update WhatsApp number in `app/page.tsx` if needed
- [ ] Verify all portfolio images exist

## Design

- **Background:** Deep charcoal `#0a0a0a`
- **Accent:** Neon red/pink `#ff2e63`
- **Style:** Glassmorphism cards, glowing CTAs, high contrast, mobile-first responsive
