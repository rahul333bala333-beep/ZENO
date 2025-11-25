# 🏢 Srideep Enterprises - React.js Website

A modern, responsive business website built with Next.js 14, React, and Tailwind CSS.

## 🌟 Features

- **Responsive Design** - Works perfectly on all devices
- **Modern UI/UX** - Clean, professional business design
- **Fast Performance** - Optimized with Next.js 14
- **SEO Optimized** - Proper meta tags and semantic HTML
- **Contact Form** - Functional contact form with validation
- **Professional Images** - AI-generated business imagery
- **Accessibility** - ARIA labels and keyboard navigation

## 🚀 Live Demo

**Current Demo**: The sandbox demo is temporary. Follow deployment guide below for permanent hosting.

## 📋 Quick Start

### Prerequisites
- Node.js 18+ installed
- pnpm package manager

### Installation

1. **Clone/Download** this project
2. **Install dependencies**:
   ```bash
   pnpm install
   ```
3. **Run development server**:
   ```bash
   pnpm run dev
   ```
4. **Open browser**: Navigate to `http://localhost:3000`

### Build for Production

```bash
pnpm run build
pnpm start
```

## 🌐 Deployment (FREE Options)

### Option 1: Vercel (Recommended)
1. Create account at [vercel.com](https://vercel.com)
2. Connect GitHub and upload project
3. Import repository to Vercel
4. Your site is live at `yourproject.vercel.app`

### Option 2: Netlify
1. Create account at [netlify.com](https://netlify.com)
2. Drag & drop project folder
3. Configure build settings:
   - Build command: `pnpm run build`
   - Publish directory: `.next`

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Main layout with SEO
│   ├── page.tsx            # Homepage with all sections
│   └── globals.css         # Global styles
├── components/
│   └── ui/                 # shadcn/ui components
├── hooks/
│   └── use-mobile.ts       # Mobile detection hook
└── lib/
    └── utils.ts            # Utility functions
```

## 🎨 Sections Included

- **Header** - Logo and responsive navigation
- **Hero** - Company introduction with CTAs
- **About** - Company overview and statistics
- **Services** - 6 business service offerings
- **Contact** - Contact info and functional form
- **Footer** - Company details and links

## 🛠️ Built With

- **Next.js 14** - React framework with App Router
- **React 19** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Modern component library
- **TypeScript** - Type safety
- **Google Fonts** - Inter & Poppins typography

## 📞 Services Offered

1. **Business Consulting** - Strategic planning and optimization
2. **Financial Planning** - Investment and financial advisory
3. **Digital Marketing** - Online presence and brand strategy
4. **Project Management** - Efficient project delivery
5. **Technology Solutions** - IT consulting and digital transformation
6. **Training & Development** - Professional skill enhancement

## 🔧 Customization

### Update Company Information
Edit `src/app/page.tsx` to update:
- Company name and description
- Contact information
- Services offered
- About section content

### Styling
- Colors: Modify Tailwind classes in components
- Fonts: Update Google Fonts in `layout.tsx`
- Layout: Adjust sections in `page.tsx`

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔍 SEO Features

- Meta tags for search engines
- Open Graph tags for social sharing
- Semantic HTML structure
- Optimized images with alt text
- Fast loading performance

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Support

For deployment help or customization:
1. Check the `DEPLOYMENT_GUIDE.md`
2. Visit [Next.js Documentation](https://nextjs.org/docs)
3. Check [Vercel Documentation](https://vercel.com/docs)

---

**Built with ❤️ for Srideep Enterprises**
