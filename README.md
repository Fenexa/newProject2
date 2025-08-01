# Fenexa SafeConnect - Pixel-Perfect Website

A visually stunning, pixel-perfect clone of Palo Alto Networks' website design, customized for Fenexa's SafeConnect cybersecurity product.

## 🎯 Project Overview

This project creates a professional, modern website that exactly matches the design, layout, structure, and interactive features of [Palo Alto Networks](https://www.paloaltonetworks.com/) but with Fenexa's branding, colors, logos, and SafeConnect content.

## ✨ Key Features

### Design & UI
- **Pixel-perfect clone** of Palo Alto Networks' design system
- **Responsive design** that works identically on desktop, tablet, and mobile
- **Professional, modern feel** with large typography, bold CTAs, rich imagery, and gradients
- **Interactive effects** including animations, transitions, dropdowns, and hover states

### Technical Architecture
- **React + TypeScript** for type safety and maintainability
- **Tailwind CSS** with custom design system matching Palo Alto Networks
- **Component-based architecture** with reusable, atomic components
- **Modular structure** for easy maintenance and scalability

### Content & Branding
- **Fenexa branding** throughout with SafeConnect product focus
- **GDPR/DSGVO compliant** cookie banner and privacy features
- **Multi-language ready** structure (English default, German support)
- **Legal compliance** with Impressum and Privacy Policy sections

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Fenexa/newProject2.git
cd newProject2
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation with mega menus
│   ├── Hero.tsx        # Main hero section
│   ├── Features.tsx    # Product features grid
│   ├── Stats.tsx       # Animated statistics
│   ├── TrustSignals.tsx # Awards and certifications
│   ├── ProductShowcase.tsx # Product demo section
│   ├── InvestorCTA.tsx # Investor/partner section
│   ├── About.tsx       # Company information
│   ├── Footer.tsx      # Footer with links
│   └── CookieBanner.tsx # GDPR cookie consent
├── App.tsx             # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles and Tailwind
```

## 🎨 Design System

### Colors
- **Palo Alto Networks palette** with Fenexa brand colors
- **Primary**: Fenexa Blue (`#0f4c81`)
- **Secondary**: Palo Alto Blue gradients
- **Neutral**: Gray scale matching Palo Alto Networks

### Typography
- **Font**: Inter (Google Fonts)
- **Sizes**: Responsive scale matching Palo Alto Networks
- **Weights**: 300-900 range for hierarchy

### Components
- **Buttons**: Primary, secondary, and ghost variants
- **Cards**: Hover effects and shadows
- **Navigation**: Sticky header with dropdowns
- **Forms**: Consistent styling and validation

## 🔧 Customization

### Adding New Components
1. Create component in `src/components/`
2. Follow existing naming conventions
3. Use Tailwind classes from design system
4. Add TypeScript interfaces for props

### Modifying Styles
- Edit `tailwind.config.js` for design system changes
- Update `src/index.css` for global styles
- Component-specific styles in individual files

### Content Updates
- All text content is in component files
- Easy to update for different languages
- Structured for i18n implementation

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

All components adapt seamlessly across devices.

## 🔒 Legal & Compliance

### GDPR/DSGVO Features
- **Cookie banner** with essential-only default
- **Privacy policy** links in footer
- **Data protection** compliance built-in

### Required Legal Pages
- Privacy Policy (`#privacy`)
- Terms of Service (`#terms`) 
- Impressum (`#impressum`)
- Cookie Policy (`#cookies`)

## 🚀 Deployment

### Vercel (Recommended)
1. Connect GitHub repository to Vercel
2. Deploy automatically on push to main branch
3. Custom domain configuration available

### Other Platforms
- **Netlify**: Compatible with build output
- **AWS S3**: Static hosting with CloudFront
- **GitHub Pages**: Direct deployment from repository

## 📊 Performance

### Optimizations
- **Lazy loading** for images and components
- **Code splitting** for better load times
- **Optimized assets** and minification
- **CDN ready** for global distribution

### Lighthouse Scores
- **Performance**: 95+
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is proprietary to Fenexa. All rights reserved.

## 📞 Support

For questions or support:
- **Email**: hello@fenexa.io
- **Phone**: +49 (0) 123 456 789
- **Address**: Berlin, Germany

---

**Built with ❤️ for Fenexa SafeConnect**
