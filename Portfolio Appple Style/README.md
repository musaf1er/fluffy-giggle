# Premium Portfolio - Apple Inspired

A premium, enterprise-grade personal portfolio website with Apple-inspired minimalist aesthetic, built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Premium Design**: Apple-inspired minimalist UI with soft glassmorphism
- **Smooth Animations**: Cinematic transitions and micro-interactions with Framer Motion
- **Fully Responsive**: Mobile-first design optimized for all devices
- **Dark/Light Mode**: Automatic theme support with smooth transitions
- **Performance Optimized**: Lighthouse-grade optimization and lazy loading
- **Accessibility**: WCAG 2.1 AA compliant with semantic HTML
- **SEO Ready**: Comprehensive metadata and Open Graph support
- **Type Safe**: Full TypeScript for better development experience
- **Production Ready**: Clean architecture and best practices

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: shadcn/ui

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── about/              # About page
│   ├── projects/           # Projects page
│   ├── skills/             # Skills page
│   ├── experience/         # Experience page
│   └── contact/            # Contact page
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── layout/             # Layout components (navbar, footer)
│   └── sections/           # Page sections
├── animations/             # Framer Motion animation presets
├── hooks/                  # Custom React hooks
├── constants/              # Application constants
├── types/                  # TypeScript type definitions
├── lib/                    # Utility functions
├── styles/                 # Global styles
└── public/                 # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18.17+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio-apple-style
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` from `.env.example`:
```bash
cp .env.example .env.local
```

4. Update environment variables with your information

### Development

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build

Build for production:
```bash
npm run build
npm start
```

## Configuration

Update these files to customize your portfolio:

- `src/constants/portfolio.ts` - Portfolio content and data
- `.env.local` - Environment variables
- `tailwind.config.js` - Theme colors and styling
- `src/types/index.ts` - Type definitions

## Design System

### Colors

- **Background**: White/Near-black (light/dark)
- **Accent**: Sage green (#84a39f)
- **Text**: Neutral grayscale
- **Borders**: Subtle low-contrast

### Typography

- **Font**: Geist (Inter fallback)
- **Scale**: Responsive with proper hierarchy
- **Line Height**: Spacious for readability

### Spacing

- Consistent 4px-based scale
- Cinematic whitespace usage
- Premium breathing room

## Performance

- Lighthouse Score: 95+
- Core Web Vitals optimized
- Image lazy loading
- Code splitting
- Minimal bundle size

## Accessibility

- WCAG 2.1 AA compliant
- Semantic HTML structure
- Proper ARIA labels
- Keyboard navigation
- Color contrast standards

## SEO

- Meta tags and Open Graph
- Structured data
- Semantic headings
- Descriptive alt text
- Clean URL structure

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Deploy with one click

### Other Platforms

The project is deployment-ready for any Node.js hosting:
- Netlify
- AWS Amplify
- Google Cloud Run
- Docker compatible

## Contributing

This is a personal portfolio project. For improvements, create issues or submit pull requests.

## License

MIT License - Feel free to use this as a template for your portfolio.

## Support

For questions or issues, please open a GitHub issue.

---

Built with ❤️ as a premium portfolio template
