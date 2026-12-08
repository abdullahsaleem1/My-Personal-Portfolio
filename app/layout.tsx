import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import Chatbot from '@/components/sections/Chatbot';
import { personSchema, websiteSchema } from '@/lib/seo';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://abdullahsaleem.vercel.app'),
  title: {
    default: 'Abdullah Saleem | Full Stack Software Engineer',
    template: '%s | Abdullah Saleem',
  },
  description:
    'Abdullah Saleem is a Full Stack Software Engineer with 3+ years of experience building business applications, ERP systems, API integrations, and AI-enabled products with TypeScript, React, Next.js, Angular, Node.js, and Python. Based in Lahore, Pakistan.',
  applicationName: 'Abdullah Saleem Portfolio',
  keywords: [
    'Abdullah Saleem',
    'Abdullah Saleem portfolio',
    'Abdullah Saleem software engineer',
    'Full Stack Software Engineer',
    'TypeScript Developer',
    'React Developer',
    'Next.js Developer',
    'Node.js Developer',
    'Angular Developer',
    'AI Integration Engineer',
    'ERP Systems',
    'Lahore Pakistan',
  ],
  authors: [{ name: 'Abdullah Saleem', url: 'https://abdullahsaleem.vercel.app' }],
  creator: 'Abdullah Saleem',
  publisher: 'Abdullah Saleem',
  category: 'technology',
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://abdullahsaleem.vercel.app',
    title: 'Abdullah Saleem | Full Stack Software Engineer',
    description:
      'Full Stack Software Engineer building business applications, ERP systems, integrations, and AI-enabled products with TypeScript, React, Node.js, and Python.',
    siteName: 'Abdullah Saleem Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdullah Saleem | Full Stack Software Engineer',
    description:
      'Full Stack Software Engineer specializing in TypeScript, React, Node.js, and AI integration.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
