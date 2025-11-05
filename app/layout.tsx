import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Enterprise Sales Consulting for B2B CEOs | Apex GTM Partners',
  description: 'We help B2B CEOs build repeatable enterprise sales motions that accelerate pipeline, shorten cycles, and increase win rates.',
  metadataBase: new URL('https://agentic-b3a5cd38.vercel.app'),
  openGraph: {
    title: 'Enterprise Sales Consulting for B2B CEOs',
    description: 'Build a repeatable, scalable enterprise sales engine.',
    url: 'https://agentic-b3a5cd38.vercel.app',
    siteName: 'Apex GTM Partners',
    images: [
      { url: '/og.png', width: 1200, height: 630, alt: 'Apex GTM Partners' }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Enterprise Sales Consulting for B2B CEOs',
    description: 'Build a repeatable, scalable enterprise sales engine.',
    images: ['/og.png']
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
