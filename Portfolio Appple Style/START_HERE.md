# 🚀 GETTING STARTED - Premium Portfolio Website

**Welcome!** Your premium, Apple-inspired portfolio website is ready to use.

## ⚡ Quick Start (5 minutes)

### 1. Open Terminal in VS Code
```
Ctrl + ` (backtick)
```

### 2. Install Dependencies
```bash
npm install
```
*This will install all 20+ dependencies including Next.js, React, Tailwind CSS, Framer Motion, etc.*

### 3. Start Development Server
```bash
npm run dev
```

### 4. Open in Browser
Navigate to: **http://localhost:3000**

### 5. You're Live! 🎉

## 📝 Your Next Steps

### Step 1: Customize Your Portfolio Data
**File:** `src/constants/portfolio.ts`

Update these sections:
- **Line 1**: Change `PORTFOLIO_OWNER` to your name
- **Line 2**: Update `PORTFOLIO_TITLE`
- **Lines 20-60**: Edit `PROJECTS` array with your projects
- **Lines 62-90**: Edit `SKILLS` array with your skills
- **Lines 92-130**: Edit `EXPERIENCE` array with your experience
- **Lines 132-150**: Update `SOCIAL_LINKS` with your profiles

### Step 2: Update Environment Variables
**File:** `.env.local`

```
NEXT_PUBLIC_SITE_NAME=Your Name
NEXT_PUBLIC_SITE_DESCRIPTION=Your tagline
NEXT_PUBLIC_GITHUB_URL=https://github.com/yourusername
NEXT_PUBLIC_LINKEDIN_URL=https://linkedin.com/in/yourusername
NEXT_PUBLIC_TWITTER_URL=https://twitter.com/yourusername
NEXT_PUBLIC_EMAIL=your.email@example.com
```

### Step 3: Customize Theme (Optional)
**File:** `tailwind.config.js`

To change the accent color from sage green to another color, edit the `sage` color values.

### Step 4: View Your Website
The website will hot-reload as you make changes. Just save and refresh!

## 📁 Key Files You Might Want to Edit

```
Essential to customize:
├── src/constants/portfolio.ts    👈 Your content (projects, skills, etc.)
├── .env.local                    👈 Your social links and email
├── tailwind.config.js            👈 Custom colors and fonts
└── src/styles/globals.css        👈 Global styling

Nice to customize:
├── public/favicon.svg            👈 Website icon
└── src/components/sections/      👈 Individual page sections
```

## 🎨 What You Get

### Pages Included
- ✅ **Home** - Hero + Featured Projects + Skills preview
- ✅ **About** - Your story and background
- ✅ **Projects** - Showcase your work with descriptions
- ✅ **Skills** - Organized by category (Frontend, Backend, Tools, Soft Skills)
- ✅ **Experience** - Professional timeline with achievements
- ✅ **Contact** - Contact form + social links

### Features Included
- ✅ Apple-inspired minimalist design
- ✅ Smooth animations throughout
- ✅ Dark/Light mode support
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Professional contact form
- ✅ SEO optimized
- ✅ Accessibility compliant
- ✅ Fast performance

## 💻 Available Commands

```bash
npm run dev              # Start development server (localhost:3000)
npm run build            # Build for production
npm start                # Run production server
npm run lint             # Check code quality
npm run type-check       # Check TypeScript
npm run format           # Format code with Prettier
```

## 🎯 Common Customizations

### Add a New Project
1. Open `src/constants/portfolio.ts`
2. Add new object to `PROJECTS` array:
```typescript
{
  id: '6',
  title: 'Your Project Name',
  description: 'Project description',
  shortDescription: 'Short version',
  category: 'fullstack',
  tags: ['React', 'Node.js', 'PostgreSQL'],
  image: 'image-url-here',
  featured: true,
  year: 2024,
  role: 'Your Role',
}
```

### Change Color Theme
1. Open `tailwind.config.js`
2. Find the `sage` color section
3. Replace hex codes with your colors

### Add More Skills
1. Open `src/constants/portfolio.ts`
2. Add to `SKILLS` array with same structure

## 📚 Documentation

- **README.md** - Full project overview
- **SETUP_GUIDE.md** - Detailed setup instructions
- **DEPLOYMENT.md** - How to deploy (Vercel, Netlify, Docker, AWS)
- **COMPLETION.md** - What was created
- **MANIFEST.md** - File structure reference

## 🌐 Ready to Deploy?

When ready to go live:

### Vercel (Easiest)
```bash
npm install -g vercel
vercel
```
See `DEPLOYMENT.md` for step-by-step instructions.

### Netlify
1. Push to GitHub
2. Connect to Netlify
3. Auto-deploys on each push

### Other Options
See `DEPLOYMENT.md` for AWS, Docker, and other platforms.

## 🐛 Troubleshooting

### Server won't start?
```bash
rm -rf node_modules
npm install
npm run dev
```

### Port 3000 in use?
```bash
npm run dev -- -p 3001
```

### Styles not updating?
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

### TypeScript errors?
```bash
npm run type-check
```

## ✨ Pro Tips

1. **Hot Reload**: Changes save automatically while `npm run dev` is running
2. **Dark Mode**: Already included! Uses system preference by default
3. **Mobile Testing**: Use Chrome DevTools (F12 → Toggle device toolbar)
4. **Lighthouse**: Check performance with `npm run build` then `npm start`
5. **SEO Check**: Update `src/app/layout.tsx` metadata as needed

## 🎓 Learning Resources

Need help with the technologies used?

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [TypeScript](https://www.typescriptlang.org/docs/)

## 📞 Quick Links

- Development: `http://localhost:3000`
- File to edit: `src/constants/portfolio.ts`
- Environment: `.env.local`
- Theme: `tailwind.config.js`
- Documentation: See `README.md`

## ✅ Your Checklist

- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] View website at `http://localhost:3000`
- [ ] Edit `src/constants/portfolio.ts` with your info
- [ ] Update `.env.local` with your links
- [ ] Customize `tailwind.config.js` (optional)
- [ ] Test on mobile
- [ ] Deploy to Vercel/Netlify

## 🎉 You're All Set!

Your portfolio website is:
✅ Fully functional
✅ Production-ready
✅ Beautifully designed
✅ Optimized for performance
✅ SEO friendly
✅ Accessible
✅ Ready to deploy

## 🚀 Ready? Let's Go!

```bash
# 1. Install
npm install

# 2. Develop
npm run dev

# 3. Edit your content in src/constants/portfolio.ts

# 4. When ready, deploy!
vercel
```

---

**Questions?** Check the documentation files:
- Setup help → `SETUP_GUIDE.md`
- Deployment → `DEPLOYMENT.md`
- File structure → `MANIFEST.md`

**Happy coding!** 🎨✨
