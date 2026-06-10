import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
});

const outfit = Outfit({
  variable: '--font-heading',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | HK Consultancy',
    default: 'HK Consultancy | Transforming Ideas into Digital Success',
  },
  description: 'Expert full-stack programming, data analytics & visualization, academic research methodology, and AI solutions custom crafted for your goals.',
  keywords: ['consulting', 'software development', 'academic help', 'data visualization', 'AI development', 'freelancing agency', 'HK Consultancy'],
  authors: [{ name: 'HK Consultancy' }],
  openGraph: {
    title: 'HK Consultancy | Transforming Ideas into Digital Success',
    description: 'Expert programming, data analytics, research support, and custom consulting.',
    url: 'https://hkconsultancy.org',
    siteName: 'HK Consultancy',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className="bg-background text-foreground font-sans min-h-screen flex flex-col antialiased">
        <Navbar />
        {/* Main Content wrapper with padding for sticky navbar */}
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
