'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import StarfieldBackground from '@/components/StarfieldBackground';
import { DISCORD_URL } from '@/components/links';

// The trading UI lives in src/components/exchange (ExchangeTradingPage +
// ExchangeProviders) and is not routed until the exchange launches.
export default function ExchangeComingSoonPage() {
  return (
    <>
      <StarfieldBackground />
      <Navigation />

      <main className="relative z-10 min-h-screen flex items-center">
        <section className="w-full pt-32 pb-24">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block mb-6 px-3 py-1 rounded-full text-xs font-mono tracking-widest uppercase bg-crystal-500/10 border border-crystal-500/30 text-crystal-400">
              Coming soon
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-wider mb-6">
              Buy <span className="text-gradient-crystal">DLT</span>
            </h1>
            <p className="text-space-600 text-lg leading-relaxed mb-4">
              A simple way to buy Dilithium with BTC, ETH or USDC is on the way.
            </p>
            <p className="text-space-600 leading-relaxed mb-10">
              Until then, the way to get DLT is to mine it. Join the Discord to hear
              first when buying opens.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Join the Discord
              </a>
              <a href="/#get-started" className="btn-secondary">
                Start Mining
              </a>
            </div>
            <p className="text-space-700 text-xs font-mono mt-12">
              We will never DM you first or ask for your recovery phrase.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
