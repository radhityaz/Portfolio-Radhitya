import type { Metadata } from 'next'
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Radhitya Guntoro Adhi | Industrial Engineering Student at ITB',
  description: 'Portfolio of Radhitya Guntoro Adhi, an Industrial Engineering student at Institut Teknologi Bandung (ITB) passionate about data analysis, production planning, and web development.',
  keywords: ['Radhitya Guntoro Adhi', 'Industrial Engineering', 'ITB', 'Portfolio', 'Web Development', 'Data Analysis', 'Production Planning'],
  authors: [{ name: 'Radhitya Guntoro Adhi', url: 'https://github.com/radhityaz' }],
  creator: 'Radhitya Guntoro Adhi',
  publisher: 'Radhitya Guntoro Adhi',
  metadataBase: new URL('https://radhitya-portfolio.vercel.app'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'id_ID',
    url: 'https://radhitya-portfolio.vercel.app',
    title: 'Radhitya Guntoro Adhi | Industrial Engineering Student at ITB',
    description: 'Portfolio of Radhitya Guntoro Adhi, an Industrial Engineering student at Institut Teknologi Bandung (ITB) passionate about data analysis, production planning, and web development.',
    siteName: 'Radhitya Guntoro Adhi Portfolio',
    images: [
      {
        url: '/profile.png',
        width: 1200,
        height: 630,
        alt: 'Radhitya Guntoro Adhi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Radhitya Guntoro Adhi | Portfolio',
    description: 'Industrial Engineering student at ITB passionate about data analysis, production planning, and web development.',
    images: ['/profile.png'],
    creator: '@radhityadhi',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} font-sans antialiased transition-colors duration-300`}
      >
        <ThemeProvider>
          <LanguageProvider> {/* Wrap children with LanguageProvider */}
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
