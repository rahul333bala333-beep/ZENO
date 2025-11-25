# 🚀 Srideep Enterprises - Deployment Guide

## 📋 Quick Deployment Options

### Option 1: Deploy to Vercel (Recommended - FREE)
1. **Create Vercel Account**: Go to [vercel.com](https://vercel.com) and sign up
2. **Connect GitHub**: Link your GitHub account
3. **Create New Repository**: Upload all the project files to a new GitHub repo
4. **Deploy**: Import your GitHub repo to Vercel
5. **Custom Domain**: Add your own domain (optional)

**Result**: Your website will be live at `yourproject.vercel.app` (FREE forever)

### Option 2: Deploy to Netlify (FREE)
1. **Create Netlify Account**: Go to [netlify.com](https://netlify.com)
2. **Drag & Drop**: Zip all project files and drag to Netlify
3. **Build Settings**: 
   - Build command: `pnpm run build`
   - Publish directory: `.next`

### Option 3: Deploy to GitHub Pages
1. **Create GitHub Repository**: Upload all files
2. **Enable GitHub Pages**: In repository settings
3. **Use GitHub Actions**: For automatic deployment

## 📁 Project Structure (Copy these files)

```
srideep-enterprises/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   └── ui/ (shadcn components)
│   ├── hooks/
│   │   └── use-mobile.ts
│   └── lib/
│       └── utils.ts
├── public/
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── components.json
└── README.md
```

## 🔧 Local Development Setup

1. **Install Node.js**: Download from [nodejs.org](https://nodejs.org)
2. **Install pnpm**: `npm install -g pnpm`
3. **Clone/Download**: Get all project files
4. **Install Dependencies**: `pnpm install`
5. **Run Development**: `pnpm run dev`
6. **Build for Production**: `pnpm run build`
7. **Start Production**: `pnpm start`

## 🌐 Custom Domain Setup

### For Vercel:
1. Go to your project dashboard
2. Click "Domains"
3. Add your custom domain
4. Update DNS records as instructed

### For Netlify:
1. Go to "Domain settings"
2. Add custom domain
3. Configure DNS

## 📞 Support

If you need help with deployment:
1. **Vercel Documentation**: [vercel.com/docs](https://vercel.com/docs)
2. **Netlify Documentation**: [docs.netlify.com](https://docs.netlify.com)
3. **Next.js Documentation**: [nextjs.org/docs](https://nextjs.org/docs)

## 🎯 Recommended: Vercel Deployment

**Why Vercel?**
- ✅ FREE hosting forever
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Perfect for Next.js
- ✅ Custom domains supported
- ✅ Automatic deployments from GitHub

**Steps:**
1. Create account at vercel.com
2. Connect GitHub
3. Upload project files to GitHub
4. Import to Vercel
5. Your site is live!

Your website will be available 24/7 at a permanent URL like: `srideep-enterprises.vercel.app`