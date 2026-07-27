import type { Metadata } from 'next';
import { Space_Grotesk, Outfit, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MeshBackground from '@/components/MeshBackground';
import { ToastProvider } from '@/components/Toast';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Pact - Freelance Delivery Escrow on GenLayer',
  description: 'Escrow protocol for freelancers and clients. Work is funded, delivered, and settled by AI consensus under GenLayer validator validation.',
  openGraph: {
    title: 'Pact - Freelance Delivery Escrow on GenLayer',
    description: 'Escrow protocol for freelancers and clients. Settle work, not arguments.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${outfit.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-abyss-950 text-text-primary antialiased">
        <MeshBackground />
        <ToastProvider>
          <Header />
          <main className="relative z-10 pt-16">
            {children}
          </main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
