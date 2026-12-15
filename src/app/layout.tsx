import type { Metadata } from 'next';
import { Orbitron, Space_Mono } from 'next/font/google';
import './globals.css';
import { DISCORD_URL, GITHUB_URL } from '@/components/links';
import Announcement from '@/components/Announcement';

const orbitron = Orbitron({
  variable: '--font-orbitron',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

const spaceMono = Space_Mono({
  variable: '--font-space-mono',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://dilithiumcoin.com'),
  title: 'Dilithium (DLT) | Post-Quantum Proof-of-Work Cryptocurrency',
  description:
    'Dilithium (DLT) is a post-quantum cryptocurrency: every transaction is signed with CRYSTALS-Dilithium (NIST FIPS 204), so it stays secure when quantum computers arrive. Proof-of-work, 25M fixed supply, SHA-256 mining.',
  alternates: { canonical: '/' },
  keywords: [
    'dilithium',
    'dilithium crypto',
    'dilithium cryptocurrency',
    'dilithium coin',
    'dilithium blockchain',
    'DLT',
    'DLT coin',
    'DLT crypto',
    'quantum-safe cryptocurrency',
    'quantum-safe crypto',
    'post-quantum cryptocurrency',
    'post quantum cryptocurrency',
    'post-quantum crypto',
    'post-quantum blockchain',
    'quantum-resistant cryptocurrency',
    'ML-DSA',
    'FIPS 204',
    'quantum resistant blockchain',
    'CRYSTALS-Dilithium',
    'proof of work',
    'SHA-256 mining',
    'crypto mining',
    'decentralized',
    'dilithiumcoin',
  ],
  icons: {
    icon: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Dilithium (DLT) | Post-Quantum Proof-of-Work Cryptocurrency',
    description:
      'A post-quantum cryptocurrency built from the ground up in Go. CRYSTALS-Dilithium signatures, fixed supply, SHA-256 proof-of-work mining.',
    siteName: 'Dilithium',
    type: 'website',
    url: 'https://dilithiumcoin.com',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Dilithium, a post-quantum cryptocurrency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dilithium (DLT) | Post-Quantum Proof-of-Work Cryptocurrency',
    description:
      'A post-quantum cryptocurrency built from scratch in Go. CRYSTALS-Dilithium signatures, 25M fixed supply, SHA-256 PoW.',
    images: ['/og-image.png'],
  },
};

// Tells search engines what the site is: the organization and its
// post-quantum cryptocurrency, with links to its official profiles.
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://dilithiumcoin.com/#org',
      name: 'Dilithium',
      url: 'https://dilithiumcoin.com',
      logo: 'https://dilithiumcoin.com/apple-touch-icon.png',
      email: 'dev@dilithiumcoin.com',
      sameAs: [GITHUB_URL, DISCORD_URL],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://dilithiumcoin.com/#website',
      name: 'Dilithium (DLT)',
      alternateName: 'Dilithium post-quantum cryptocurrency',
      url: 'https://dilithiumcoin.com',
      publisher: { '@id': 'https://dilithiumcoin.com/#org' },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Dilithium node, wallet and miner',
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'macOS, Linux, Windows',
      description:
        'Open-source software for Dilithium (DLT), a post-quantum cryptocurrency secured by CRYSTALS-Dilithium signatures.',
      downloadUrl: 'https://github.com/luccadimario/dilithiumcoin/releases/latest',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': 'https://dilithiumcoin.com/#org' },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${orbitron.variable} ${spaceMono.variable} antialiased bg-space-950 text-slate-200`}
        style={{
          fontFamily: "'Space Mono', monospace, sans-serif",
        }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <Announcement />
      </body>
    </html>
  );
}
