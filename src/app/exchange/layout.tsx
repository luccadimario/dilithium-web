import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Buy DLT | Dilithium Post-Quantum Cryptocurrency',
  description:
    'Buying Dilithium (DLT), the post-quantum cryptocurrency, with BTC, ETH or USDC is coming soon. Join the Discord to hear first, or start mining DLT today.',
  alternates: { canonical: '/exchange' },
};

export default function ExchangeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
