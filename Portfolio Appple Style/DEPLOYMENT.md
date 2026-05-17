# Deployment Guide - Premium Portfolio

A complete guide to deploy your portfolio website to various platforms.

## 🚀 Vercel (Recommended)

Vercel is the creators of Next.js and offers seamless deployment with automatic builds and previews.

### Steps:
1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/portfolio
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Set environment variables in dashboard
   - Click "Deploy"

3. **Custom Domain**
   - In Vercel dashboard, go to Settings > Domains
   - Add your custom domain
   - Update DNS records as instructed

## 🌐 Netlify

Deploy directly from Git with continuous deployment.

### Steps:
1. **Push to Git**
   ```bash
   git push origin main
   ```

2. **Connect to Netlify**
   - Visit [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Choose your Git provider
   - Select your repository

3. **Configure Build**
   - Build command: `npm run build`
   - Publish directory: `.next`

4. **Deploy**
   - Click "Deploy site"

## 🐳 Docker Deployment

Deploy using Docker containers.

### Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Build and Run
```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

## AWS Deployment

### Using AWS Amplify
1. Connect GitHub repository
2. Configure build settings
3. Set environment variables
4. Deploy

### Using EC2
1. Launch an EC2 instance
2. Install Node.js and npm
3. Clone repository
4. Install dependencies: `npm install`
5. Build: `npm run build`
6. Start: `npm start`
7. Use PM2 for process management

## Environment Variables

Create `.env.production` with:
```
NEXT_PUBLIC_SITE_NAME=Your Name
NEXT_PUBLIC_SITE_DESCRIPTION=Your Description
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_GITHUB_URL=https://github.com/username
NEXT_PUBLIC_LINKEDIN_URL=https://linkedin.com/in/username
NEXT_PUBLIC_TWITTER_URL=https://twitter.com/username
NEXT_PUBLIC_EMAIL=your.email@example.com
```

## Pre-Deployment Checklist

- [ ] Update portfolio data in `src/constants/portfolio.ts`
- [ ] Update site URL in environment variables
- [ ] Update social media links
- [ ] Add your profile image
- [ ] Review all project descriptions
- [ ] Test on mobile devices
- [ ] Check Lighthouse score (95+)
- [ ] Verify SEO meta tags
- [ ] Test dark/light mode
- [ ] Update sitemap.xml with actual URL
- [ ] Test contact form functionality
- [ ] Review accessibility with screen reader

## Performance Optimization

### Image Optimization
- Use Next.js Image component
- Optimize images before uploading
- Use WebP format when possible
- Set proper dimensions

### Code Splitting
- Already handled by Next.js
- Monitor bundle size with `npm run build`

### Caching Strategy
```javascript
// Already configured in next.config.js
headers: async () => [
  {
    source: '/static/:path*',
    headers: [
      {
        key: 'Cache-Control',
        value: 'public, max-age=31536000, immutable',
      },
    ],
  },
]
```

## Monitoring & Analytics

### Add Google Analytics (Optional)
1. Create Google Analytics account
2. Add tracking ID to environment variables
3. Integrate with next-analytics

### Monitor Performance
- Use Vercel Analytics
- Check Core Web Vitals in Google Search Console
- Monitor error rates and user sessions

## Maintenance

### Regular Updates
```bash
npm update
npm audit
npm audit fix
```

### Content Updates
1. Update portfolio data locally
2. Commit and push changes
3. Automatic deployment triggers
4. Verify changes on live site

## Troubleshooting

### Build Failures
- Check Node version compatibility
- Verify all dependencies are installed
- Check for TypeScript errors: `npm run type-check`
- Review build logs in deployment platform

### Performance Issues
- Run Lighthouse audit
- Check image sizes
- Review bundle size
- Optimize animations

### SEO Issues
- Verify meta tags
- Check robots.txt
- Validate sitemap.xml
- Test Open Graph tags

## Security

### Best Practices
- Keep dependencies updated
- Use environment variables for secrets
- Enable HTTPS (automatic with Vercel/Netlify)
- Set security headers (configured)
- Regular security audits

### SSL Certificate
- Automatically provided by most platforms
- Verify HTTPS in browser

## Support & Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion)

---

Your portfolio is ready to be deployed! Choose your preferred platform and follow the steps above.
