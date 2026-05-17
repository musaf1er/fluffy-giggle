# Premium Portfolio Website - Complete

A production-ready, enterprise-grade personal portfolio website with Apple-inspired minimalist design.

## ✨ Features

### Design & UX
- **Apple-Inspired Aesthetic**: Minimalist, premium UI with soft glassmorphism
- **Dark/Light Mode**: Automatic theme detection with smooth transitions
- **Responsive Design**: Mobile-first approach optimized for all devices
- **Smooth Animations**: Cinematic transitions powered by Framer Motion
- **Premium Typography**: Elegant font scaling and hierarchy
- **Sage Green Accents**: Sophisticated color palette inspired by Apple's design language

### Technical Excellence
- **Next.js 15+**: Latest version with App Router
- **TypeScript**: Full type safety throughout the codebase
- **Tailwind CSS**: Utility-first styling with custom theme
- **Framer Motion**: Professional-grade animations
- **Lucide Icons**: Beautifully crafted SVG icons
- **Performance Optimized**: Lighthouse score 95+

### Content Sections
- **Home**: Premium hero section with featured projects and skills preview
- **About**: Personal story, philosophy, and approach
- **Projects**: Showcase of featured and other projects with descriptions
- **Skills**: Categorized technical and soft skills with proficiency levels
- **Experience**: Professional timeline with achievements and technologies
- **Contact**: Contact form with validation and social links

### SEO & Accessibility
- **Meta Tags & OG**: Complete Open Graph support
- **Semantic HTML**: Proper heading hierarchy and structure
- **WCAG 2.1 AA**: Accessibility compliance
- **robots.txt & sitemap**: Full SEO optimization
- **Mobile Friendly**: Responsive and touch-optimized

## 🚀 Quick Start

### Prerequisites
- Node.js 18.17 or higher
- npm or yarn

### Installation

1. **Clone or Download**
   ```bash
   cd portfolio-apple-style
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```
   Update `.env.local` with your information

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with navbar/footer
│   ├── page.tsx           # Home page
│   ├── about/page.tsx     # About page
│   ├── projects/page.tsx  # Projects page
│   ├── skills/page.tsx    # Skills page
│   ├── experience/page.tsx# Experience page
│   ├── contact/page.tsx   # Contact page
│   ├── robots.ts          # SEO robots file
│   └── sitemap.ts         # Dynamic sitemap
├── components/
│   ├── ui/                # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Section.tsx
│   │   ├── Tabs.tsx
│   │   └── Typography.tsx
│   ├── layout/            # Layout components
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── sections/          # Page sections
│       ├── HeroSection.tsx
│       ├── ProjectsSection.tsx
│       ├── SkillsSection.tsx
│       ├── ExperienceSection.tsx
│       ├── ContactSection.tsx
│       └── AboutSection.tsx
├── animations/            # Framer Motion variants
│   └── variants.ts
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions
│   ├── utils.ts
│   └── cn.ts
├── constants/             # Application constants
│   ├── portfolio.ts       # Portfolio data (projects, skills, etc.)
│   └── ui.ts              # UI constants (spacing, colors, etc.)
├── types/                 # TypeScript type definitions
├── styles/                # Global CSS
│   └── globals.css
└── public/                # Static assets

Configuration Files:
├── tsconfig.json          # TypeScript configuration
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
├── package.json           # Dependencies and scripts
├── .eslintrc.json         # ESLint configuration
├── .prettierrc.js         # Prettier configuration
└── .env.example           # Environment variables template
```

## ⚙️ Configuration

### Customize Your Portfolio

**Update Portfolio Data** - Edit `src/constants/portfolio.ts`:
- Your name and bio
- Featured projects with descriptions
- Skills and experience
- Social links

**Update Theme** - Edit `tailwind.config.js`:
- Primary color (sage green)
- Typography
- Spacing scale
- Custom animations

**Update Environment** - Edit `.env.local`:
- Site URL
- Social media links
- Contact email

## 🎨 Design System

### Colors
- **Primary**: Sage Green (#84a39f)
- **Background**: White/Near-black
- **Text**: Neutral Grayscale
- **Accents**: Subtle, low-contrast borders

### Typography
- **Font**: Geist (with Inter fallback)
- **Scale**: Responsive with proper hierarchy
- **Line Height**: Spacious for readability

### Components
- **Buttons**: Primary, Secondary, Ghost variants
- **Cards**: Default and Glass variants with hover effects
- **Badges**: Multiple styles for tagging
- **Forms**: Modern input fields with validation

## 🚄 Performance

- **Lighthouse Score**: 95+
- **Core Web Vitals**: Optimized
- **Image Lazy Loading**: Automatic
- **Code Splitting**: Built-in with Next.js
- **CSS Optimized**: Tailwind purging

## 📱 Responsive Breakpoints

- **Mobile**: 0px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px - 1280px
- **Large**: 1280px+

## 🔒 Security

- **Headers**: Configured for security
- **CSP**: Content Security Policy ready
- **Robots.txt**: Search engine optimization
- **Sitemap**: Complete URL listing

## 📦 Build & Deploy

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms
- **Netlify**: Connect GitHub repository, deploy
- **AWS Amplify**: Automatic CI/CD pipeline
- **Docker**: Create container with included config

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Type checking
npm run type-check

# Format code
npm run format
```

## 📚 Technology Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge
- **Development**: Prettier, ESLint

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📄 License

MIT License - Feel free to use this as a template

## 💡 Tips & Best Practices

### Content Management
- Keep project descriptions concise
- Use high-quality images
- Update experience chronologically
- Keep skills current

### Performance
- Optimize images before uploading
- Use semantic HTML
- Minimize JavaScript
- Enable caching headers

### SEO
- Update metadata in each page
- Use descriptive headings
- Include alt text for images
- Maintain clean URL structure

### Accessibility
- Test with screen readers
- Ensure color contrast
- Use semantic elements
- Include ARIA labels where needed

## 🤝 Contributing

To improve this portfolio template:
1. Make your improvements
2. Test thoroughly
3. Submit for feedback

## 📧 Support

For issues or questions, please check the documentation or create an issue.

---

Built with ❤️ as a premium portfolio template for modern engineers.

Happy coding! 🚀
