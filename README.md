# NextGen Product Labs - Modern Animated Website

A fast, elegant, animation-rich marketing website built with Next.js, GSAP, and Framer Motion.

## 🚀 Features

- **Modern Design**: Clean, professional design with brand colors (#FE3231, #010202, #FEFEFE)
- **Smooth Animations**: GSAP-powered animations with ScrollTrigger and Framer Motion
- **Responsive Layout**: Mobile-first design that works on all devices
- **Performance Optimized**: Built with Next.js 14 and optimized for speed
- **Accessibility**: WCAG 2.2 compliant with proper ARIA labels
- **SEO Ready**: Meta tags, structured data, and semantic HTML

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Animations**: GSAP, ScrollTrigger, Framer Motion
- **Smooth Scrolling**: Lenis
- **Text Effects**: Split-Type
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nextgen-product-labs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Design System

### Colors
- **Primary Red**: #FE3231 (CTAs, active highlights)
- **Deep Black**: #010202 (primary backgrounds, headlines)
- **Off White**: #FEFEFE (page background, sections)
- **Light Gray**: #E5E4E4 (cards, dividers, surfaces)
- **Medium Gray**: #797877 (secondary text, hover, subtitles)

### Typography
- **Display Font**: Lato (700/800 for headings)
- **Body Font**: Open Sans (400/500 for body text)

### Animation Timings
- **Entrance**: 0.6–0.9s power3.out
- **Scroll Scrub**: 0.2–0.5s
- **Stagger**: 0.02–0.04s
- **Hover**: 200–250ms
- **Max Scale**: 1.03

## 🧩 Components

### Core Components
- `Header`: Transparent to solid scroll effect with mega menu
- `Hero`: Animated text reveal with parallax background
- `ProgramHighlights`: Hover-elevating program cards
- `VirtualOfficeTeaser`: Pinned scrollytelling sequence
- `TestimonialsSection`: Carousel with video pop-ups
- `StatsSection`: Animated counters and progress bars
- `PartnersSection`: Grayscale to color hover effects
- `FloatingCTA`: Sticky "Enroll Now" button
- `Footer`: Comprehensive footer with newsletter signup

### Animation Effects
- **Text Split Reveal**: Split-Type + GSAP for headlines
- **Multi-Layer Parallax**: Background elements with depth
- **Pin & Animate**: Virtual Office steps sequence
- **Magnetic Buttons**: Interactive CTA buttons
- **Scroll-Triggered**: Counters, progress bars, and reveals
- **Hover Effects**: Card lifts, icon scales, and transitions

## 📱 Pages

- **Home** (`/`): Main landing page with all sections
- **About** (`/about`): Company information and team
- **Programs** (`/programs`): Course offerings and details
- **Virtual Model Office** (`/virtual-model-office`): Interactive demo
- **Career Services** (`/career-services`): Job placement and support
- **Testimonials** (`/testimonials`): Student success stories
- **Blog** (`/blog`): Industry insights and resources
- **Contact** (`/contact`): Lead forms and contact information

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file:
```env
NEXT_PUBLIC_GA_ID=your-ga-id
NEXT_PUBLIC_HOTJAR_ID=your-hotjar-id
NEXT_PUBLIC_HUBSPOT_PORTAL_ID=your-hubspot-id
```

### Tailwind Configuration
The design system is configured in `tailwind.config.js` with:
- Custom color palette
- Animation keyframes
- Font family definitions
- Custom utilities

## 📊 Performance

### Lighthouse Targets
- **Performance**: ≥ 90
- **Accessibility**: ≥ 90
- **Best Practices**: ≥ 90
- **SEO**: ≥ 90

### Performance Metrics
- **TTFB**: < 1s
- **LCP**: < 2.5s
- **CLS**: < 0.1
- **TBT**: < 200ms

## ♿ Accessibility

- Keyboard navigation support
- Screen reader compatibility
- ARIA labels on interactive elements
- Color contrast compliance
- Motion reduction support
- Semantic HTML structure

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository
2. Configure build settings
3. Deploy automatically on push

### Other Platforms
- **Netlify**: Compatible with Next.js
- **AWS Amplify**: Full-stack deployment
- **Docker**: Containerized deployment

## 📈 Analytics & Tracking

### Google Analytics 4
- Page views and user behavior
- Custom events for conversions
- E-commerce tracking

### Conversion Tracking
- Lead form submissions
- CTA button clicks
- Program interest tracking
- Video engagement metrics

## 🔍 SEO

- Meta tags and Open Graph
- Structured data (JSON-LD)
- Sitemap generation
- Robots.txt configuration
- Canonical URLs
- Breadcrumb navigation

## 🧪 Development

### Code Quality
- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting
- Husky for pre-commit hooks

### Testing
- Component testing with Jest
- E2E testing with Playwright
- Lighthouse CI for performance
- Accessibility testing

## 📚 Resources

### Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [GSAP Documentation](https://greensock.com/docs/)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

### Design Assets
- Brand guidelines and assets
- Icon library (Lucide React)
- Image optimization guidelines
- Animation reference guide

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is proprietary software. All rights reserved by NextGen Product Labs.

## 🆘 Support

For technical support or questions:
- **Email**: dev@nextgenproductlabs.com
- **Documentation**: [Internal Wiki]
- **Slack**: #nextgen-dev-team

---

**Built with ❤️ by the NextGen Product Labs Development Team**
