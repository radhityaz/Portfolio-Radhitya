# Portfolio Radhitya Guntoro Adhi

Modern, responsive portfolio website built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Multi-language Support**: English and Indonesian translations
- **Dark/Light Mode**: Toggle between themes with persistent localStorage
- **Responsive Design**: Optimized for all screen sizes
- **Smooth Animations**: Framer Motion animations throughout
- **Contact Form**: Integrated with EmailJS for real-time messaging
- **SEO Optimized**: Meta tags and Open Graph support
- **Accessibility**: ARIA labels and semantic HTML

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.3.0
- **Animations**: Framer Motion 10.16.16
- **Email**: EmailJS
- **Icons**: React Icons, Hero Icons

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/radhityaz/Portfolio-Radhitya.git
cd Portfolio-Radhitya
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Create a `.env.local` file in the root directory:
```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

4. Set up EmailJS:
   - Sign up at [EmailJS](https://www.emailjs.com/)
   - Create a new email service
   - Create a new email template
   - Copy your Service ID, Template ID, and Public Key to `.env.local`

5. Run the development server:
```bash
npm run dev
# or
yarn dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
Portfolio-Radhitya/
├── app/                      # Next.js App Router
│   ├── page.tsx             # Main page
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/               # React components
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── CareerGoals.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── context/                  # React Context
│   ├── ThemeContext.tsx
│   └── LanguageContext.tsx
├── translations/             # i18n files
│   ├── en.json
│   └── id.json
└── public/                   # Static assets
```

## Environment Variables

Create a `.env.local` file with the following variables:

```env
# EmailJS Configuration
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id_here
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id_here
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key_here
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Updating Content

1. **Personal Information**: Edit `components/About.tsx`
2. **Skills**: Modify `components/Skills.tsx`
3. **Projects**: Update `components/Projects.tsx`
4. **Experience**: Change `components/Experience.tsx`
5. **Career Goals**: Edit `components/CareerGoals.tsx`

### Adding Translations

Add new translations in `translations/en.json` and `translations/id.json`:

```json
{
  "newSection": {
    "title": "Title in English",
    "subtitle": "Subtitle in English"
  }
}
```

Then use in components:
```tsx
import { useLanguage } from '@/context/LanguageContext'

const MyComponent = () => {
  const { t } = useLanguage()
  return <h1>{t('newSection.title')}</h1>
}
```

### Changing Theme Colors

Edit `tailwind.config.ts`:

```ts
theme: {
  extend: {
    colors: {
      primary: '#3B82F6',    // Your primary color
      secondary: '#10B981',   // Your secondary color
    }
  }
}
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

Build the project:
```bash
npm run build
```

The output will be in the `.next` folder. Follow your platform's Next.js deployment guide.

## Performance

- **Lighthouse Score**: 90+ across all metrics
- **Image Optimization**: Using Next.js Image component
- **Code Splitting**: Automatic with Next.js App Router
- **Lazy Loading**: Components load on scroll

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

**Radhitya Guntoro Adhi**
- Email: radhityaguntoroadhi@gmail.com
- GitHub: [@radhityaz](https://github.com/radhityaz)
- LinkedIn: [Radhitya Guntoro Adhi](https://www.linkedin.com/in/radhitya-guntoro-adhi-8869b1314)
- Instagram: [@radhityadhi](https://www.instagram.com/radhityadhi)

---

Made with ❤️ by Radhitya Guntoro Adhi
