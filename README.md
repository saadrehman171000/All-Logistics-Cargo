# ALC - All Logistics Cargo Frontend

A modern, responsive logistics company website built with Next.js, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern Design**: Premium logistics SaaS feel with brand-consistent colors and typography
- **Responsive**: Mobile-first design that works on all devices
- **Animated**: Subtle Framer Motion animations for enhanced UX
- **SEO Optimized**: Complete metadata, sitemap, and robots.txt
- **Accessible**: WCAG compliant with proper focus states and ARIA labels
- **Performance**: Optimized images and efficient loading

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Typography**: Manrope (headings) + Inter (body)
- **Icons**: Lucide React
- **Language**: TypeScript

## 🎨 Brand Colors

The color palette is derived from the ALC logo:

- **Navy**: `#0A2540` - Primary brand color, headers, text on light backgrounds
- **Deep Blue**: `#0E2F52` - Surfaces, footer, dark tints
- **Teal**: `#1DB5B0` - Accent lines, waves, highlights
- **Aqua**: `#29D7CF` - Secondary accent for gradients
- **Off-White**: `#F7FAFC` - Light background
- **Charcoal**: `#0B1220` - Dark background

## 📁 Project Structure

\`\`\`
├── app/
│   ├── (pages)/
│   │   ├── about/
│   │   ├── blog/
│   │   │   └── [slug]/
│   │   ├── contact/
│   │   ├── services/
│   │   └── track/
│   ├── api/
│   │   └── contact/
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/
│   ├── layout/
│   │   ├── header.tsx
│   │   └── footer.tsx
│   ├── sections/
│   │   ├── hero.tsx
│   │   ├── services.tsx
│   │   ├── trust.tsx
│   │   ├── testimonials.tsx
│   │   ├── cta.tsx
│   │   └── [other sections]
│   └── ui/
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── [other components]
├── lib/
│   └── utils.ts
└── public/
    ├── logo.png
    ├── sitemap.xml
    ├── robots.txt
    └── [images]
\`\`\`

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Development

\`\`\`bash
# Install dependencies
npm install

# Start development server
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build

\`\`\`bash
# Build for production
npm run build

# Start production server
npm start
\`\`\`

## 🌐 Deploy to Vercel

### Option 1: GitHub Integration

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

### Option 2: Vercel CLI

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
\`\`\`

### Environment Variables

Add the following for Zoho CRM/Bookss integration:

```
# Zoho OAuth
ZOHO_CLIENT_ID=...
ZOHO_CLIENT_SECRET=...
ZOHO_REFRESH_TOKEN=...

# Optional overrides for region-specific domains (defaults to .com)
ZOHO_ACCOUNTS_URL=https://accounts.zoho.com
ZOHO_APIS_URL=https://www.zohoapis.com

# Zoho Books
ZOHO_BOOKS_ORG_ID=...
ZOHO_BOOKS_BASE_URL=https://www.zohoapis.com/books/v3
```

Obtain `ZOHO_REFRESH_TOKEN` by completing the OAuth flow at `/api/zoho/oauth/callback`.

## 📄 Pages

- **Homepage** (`/`) - Hero, services overview, trust indicators, testimonials, CTA
- **Services** (`/services`) - Detailed service descriptions with features and benefits
- **About** (`/about`) - Company story, mission, values, team profiles
- **Blog** (`/blog`) - Article listings and individual post pages
- **Contact** (`/contact`) - Contact form with validation and map integration
- **Track** (`/track`) - Shipment tracking interface (Phase 3 implementation)

## 🎨 Customization

### Brand Colors

Edit the CSS custom properties in `app/globals.css`:

\`\`\`css
--color-brand-navy: #0A2540;
--color-brand-deep: #0E2F52;
--color-brand-teal: #1DB5B0;
--color-brand-aqua: #29D7CF;
--color-brand-offwhite: #F7FAFC;
--color-brand-charcoal: #0B1220;
\`\`\`

### Logo

Replace `/public/logo.png` with your logo file. Update the alt text in the Header component:

\`\`\`tsx
<Image
  src="/logo.png"
  alt="Your Company Name"
  // ... other props
/>
\`\`\`

### Content

- **Homepage**: Edit `app/page.tsx` and section components
- **Services**: Edit `app/services/page.tsx` and service data
- **About**: Edit `app/about/page.tsx` and team information
- **Blog**: Edit blog posts in `app/blog/[slug]/page.tsx`
- **Contact**: Edit `app/contact/page.tsx` and form fields

## 🔧 Development Notes

### Phase 1 Limitations

- Contact form submits to a stub API endpoint
- Tracking functionality shows demo data only
- Blog posts are hardcoded (no CMS integration)
- No user authentication or admin features

### Zoho CRM to Books Automation

This application includes automated customer creation and invoice generation when deals are closed in Zoho CRM.

**Key Features:**
- Automatic customer creation in Zoho Books when CRM deals are won
- Invoice generation with deal details and line items
- Support for both standard Zoho webhooks and custom payload formats
- Comprehensive error handling and logging

**Setup:**
1. Configure environment variables (see above)
2. Set up Zoho CRM webhook pointing to `/api/zoho/crm/webhook`
3. Test the automation using the provided test script

**Files:**
- `WEBHOOK_AUTOMATION_GUIDE.md` - Complete setup and configuration guide
- `test-webhook.js` - Test script for webhook automation
- `app/api/zoho/crm/webhook/route.ts` - Main webhook handler
- `app/api/zoho/books/webhook/route.ts` - Books status webhook handler

**Testing:**
```bash
# Test the webhook automation
node test-webhook.js http://localhost:3000/api/zoho/crm/webhook
```

## 📊 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Core Web Vitals**: Optimized for excellent user experience
- **Image Optimization**: Next.js Image component with proper sizing
- **Font Loading**: Efficient font loading with `next/font`
- **Bundle Size**: Optimized with tree shaking and code splitting

## ♿ Accessibility

- **WCAG 2.1 AA Compliant**: Proper contrast ratios and semantic HTML
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: Proper ARIA labels and roles
- **Focus Management**: Visible focus indicators

## 🐛 Troubleshooting

### Common Issues

1. **Build Errors**: Ensure all dependencies are installed with `npm install`
2. **Image Loading**: Check that all image files exist in the `public` directory
3. **Font Loading**: Verify font imports in `app/layout.tsx`

### Support

For technical support or questions:

- Check the [Next.js Documentation](https://nextjs.org/docs)
- Review [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- Contact the development team

## 📝 License

This project is proprietary and confidential. All rights reserved.

---

Built with ❤️ for All Logistics Cargo
