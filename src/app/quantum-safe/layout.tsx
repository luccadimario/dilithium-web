import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'What Makes a Post-Quantum Cryptocurrency? | Dilithium (DLT)',
  description:
    'Quantum computers will break the ECDSA and RSA signatures most cryptocurrencies rely on. See how Dilithium uses NIST-standard CRYSTALS-Dilithium (ML-DSA) signatures to be a post-quantum cryptocurrency.',
  alternates: { canonical: '/quantum-safe' },
  keywords: [
    'post-quantum cryptocurrency',
    'post quantum cryptocurrency',
    'quantum-safe cryptocurrency',
    'quantum resistant crypto',
    'post-quantum blockchain',
    'CRYSTALS-Dilithium signatures',
    'quantum computing cryptocurrency threat',
    'quantum proof crypto',
  ],
};

export default function QuantumSafeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
