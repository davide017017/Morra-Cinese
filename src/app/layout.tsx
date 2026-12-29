import type { Metadata, Viewport } from 'next';
import { Geist } from 'next/font/google';
import Background from './components/Background';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const title = 'Morra Cinese';
const description = 'Gioca a carta, pietra e forbici contro il computer: scegli il personaggio e vinci la partita.';

export const metadata: Metadata = {
  metadataBase: new URL('https://morra-cinese-davide017017.netlify.app'),
  title,
  description,
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/icons/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icons/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: { url: '/icons/apple-touch-icon.png', sizes: '180x180' },
  },
  openGraph: {
    title,
    description,
    url: '/',
    siteName: title,
    locale: 'it_IT',
    type: 'website',
    images: [
      {
        url: '/anteprima-social.jpg',
        width: 1200,
        height: 630,
        alt: 'Morra Cinese: quattro personaggi del gioco sotto il titolo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export const viewport: Viewport = {
  themeColor: '#7d1f35',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={`${geistSans.variable} flex min-h-screen flex-col font-sans antialiased`}>
        <Background />
        {children}
      </body>
    </html>
  );
}
