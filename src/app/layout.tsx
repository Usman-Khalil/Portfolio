import type { Metadata, Viewport } from 'next'
import { Inter, Lora } from 'next/font/google'
import './globals.css'
import LenisProvider from '@/components/LenisProvider'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

const anthropicFont = Lora({
  subsets: ['latin'],
  variable: '--font-anthropic',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://usman-khalil.vercel.app'),
  icons: {
    icon: '/images/usman/logo.png',
    shortcut: '/images/usman/logo.png',
    apple: '/images/usman/logo.png',
  },
  title: {
    default: 'Usman Khalil — Software Engineering Student',
    template: '%s | Usman Khalil',
  },
  description:
    'Software Engineering student and C++ developer focused on desktop applications, low-level debugging, and problem solving.',
  keywords: [
    'Usman Khalil',
    'Software Engineering',
    'C++ Developer',
    'SFML',
    'Windows Game Developer',
    'Debugger',
  ],
  authors: [{ name: 'Usman Khalil', url: 'https://github.com/Usman-Khalil' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://usman-khalil.vercel.app',
    title: 'Usman Khalil — Software Engineering Student',
    description:
      'Software Engineering student and C++ developer focused on desktop applications, low-level debugging, and problem solving.',
    siteName: 'Usman Khalil Portfolio',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Usman Khalil — Software Engineering Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Usman Khalil — Software Engineering Student',
    description:
      'Software Engineering student and C++ developer focused on desktop applications, low-level debugging, and problem solving.',
    images: ['/images/og-image.png'],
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
}

export const viewport: Viewport = {
  themeColor: '#121212',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${anthropicFont.variable} antialiased bg-[#121212] text-white overflow-x-hidden min-h-screen content-font`}>
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
