import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import StarfieldBackground from '@/components/StarfieldBackground';
import { GITHUB_URL } from '@/components/links';

export const metadata: Metadata = {
  title: 'Launch & Distribution | Dilithium (DLT)',
  description:
    'How Dilithium (DLT) launched and who holds it: no premine, no ICO, no dev fee. Launch date, supply, and the largest addresses, including the developer’s, all verifiable on-chain.',
  alternates: { canonical: '/distribution' },
};

// Snapshot from a full replay of the chain (chainaudit_test.go).
// Balances combine the raw and dlt1 forms of each address.
const SNAPSHOT = {
  height: 199986,
  date: 'December 7, 2026',
  supply: 9999300,
  maxSupply: 25000000,
  holders: 51,
};

const TOP_HOLDERS = [
  { address: 'f21d6b988a1dfe7d519fddafbb1efea4bf234cb4', dlt: 1678155, note: 'Developer' },
  { address: 'ebaaf46d57752c98c70a0667ff6a45648e2aa188', dlt: 1460200, note: 'Early independent miner' },
  { address: '609af1fa9f23f3f691eb0a2445549868c63dc32e', dlt: 736750, note: '' },
  { address: '4ddfbefa98426faa729ad2fe4ac896f015429896', dlt: 606504, note: '' },
  { address: 'b0e70377a09809219ed7ece981efb2984de27483', dlt: 502739, note: '' },
  { address: 'ca6d10d565aef47268ac11cf5cd8a43df73a9c82', dlt: 450550, note: '' },
  { address: 'c338829295ec7eac3d9bb35128ed6d511dd021a1', dlt: 446951, note: '' },
  { address: '5a553dc354417a4f8829c332932877fda9f0c302', dlt: 441750, note: '' },
  { address: 'b4a23c5c442661b5ace45c9d8ba7e7988977c6f6', dlt: 326950, note: '' },
  { address: '01a60f4dd7433b987a93916b9d0e5b6e4ca8ea57', dlt: 306900, note: '' },
];

const fmt = (n: number) => n.toLocaleString('en-US');
const pct = (n: number, of: number) => `${((n * 100) / of).toFixed(1)}%`;

const FACTS = [
  { label: 'Public launch', value: 'Feb 13, 2026', sub: 'block 1' },
  { label: 'Premine', value: 'None', sub: 'genesis has no transactions' },
  { label: 'Mined so far', value: `${fmt(SNAPSHOT.supply)} DLT`, sub: `${pct(SNAPSHOT.supply, SNAPSHOT.maxSupply)} of the 25M cap` },
  { label: 'Addresses holding DLT', value: fmt(SNAPSHOT.holders), sub: `at block ${fmt(SNAPSHOT.height)}` },
];

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card-space p-6 sm:p-8 border-crystal-500/20">
      <h2 className="font-heading text-xl font-bold text-white mb-4 tracking-wide">{title}</h2>
      <div className="space-y-3 text-space-600 leading-relaxed">{children}</div>
    </div>
  );
}

export default function DistributionPage() {
  const top10 = TOP_HOLDERS.reduce((s, h) => s + h.dlt, 0);
  const rest = SNAPSHOT.supply - top10;

  return (
    <>
      <StarfieldBackground />
      <Navigation />

      <main className="relative z-10">
        <section className="pt-32 pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block mb-6 px-3 py-1 rounded-full text-xs font-mono tracking-widest uppercase bg-crystal-500/10 border border-crystal-500/30 text-crystal-400">
              Fair launch
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-wider mb-6">
              Launch &amp; <span className="text-gradient-crystal">Distribution</span>
            </h1>
            <p className="text-space-600 text-lg leading-relaxed max-w-2xl mx-auto">
              No premine, no ICO, no dev fee. Every DLT that exists was mined as a block reward,
              and everything on this page can be checked against the chain.
            </p>
          </div>
        </section>

        <section className="pb-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {FACTS.map((f) => (
              <div key={f.label} className="card-space p-5 text-center">
                <div className="text-xs font-mono uppercase tracking-widest text-space-500 mb-2">{f.label}</div>
                <div className="font-heading text-xl sm:text-2xl font-bold text-white">{f.value}</div>
                <div className="text-xs text-space-600 mt-1">{f.sub}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="pb-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <Card title="How it launched">
              <p>
                The public network started on <strong className="text-white">February 13, 2026</strong>, when block 1 was mined.
                The genesis block (block 0) is a fixed block built into the software. Its timestamp, February 1, 2025,
                is a placeholder from when the protocol was designed, not a launch date: nothing was mined before
                February 13, 2026, as the timestamp of block 1 shows.
              </p>
              <p>
                The genesis block contains no transactions, so no coins were created for anyone in advance.
                Every block since pays its miner 50 DLT. That reward halves every 250,000 blocks, which caps supply at
                25,000,000 DLT.
              </p>
            </Card>

            <Card title="Largest holders">
              <p>
                At block {fmt(SNAPSHOT.height)} ({SNAPSHOT.date}). Shares are of the {fmt(SNAPSHOT.supply)} DLT mined so far
                and of the 25,000,000 DLT that will ever exist. Like any young proof-of-work coin, early miners hold most of
                the supply; their share shrinks as the remaining 60% is mined.
              </p>
              <div className="overflow-x-auto -mx-2">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="text-left text-xs font-mono text-space-500 uppercase tracking-widest">
                      <th className="py-3 px-2 border-b border-space-700">#</th>
                      <th className="py-3 px-2 border-b border-space-700">Address</th>
                      <th className="py-3 px-2 border-b border-space-700 text-right">DLT</th>
                      <th className="py-3 px-2 border-b border-space-700 text-right">Of mined</th>
                      <th className="py-3 px-2 border-b border-space-700 text-right">Of max</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TOP_HOLDERS.map((h, i) => (
                      <tr key={h.address} className={i % 2 === 0 ? 'bg-space-900/30' : ''}>
                        <td className="py-2 px-2 border-b border-space-800 font-mono text-space-500">{i + 1}</td>
                        <td className="py-2 px-2 border-b border-space-800">
                          <span className="font-mono text-crystal-400 break-all">{h.address}</span>
                          {h.note && <span className="block text-xs text-white mt-0.5">{h.note}</span>}
                        </td>
                        <td className="py-2 px-2 border-b border-space-800 text-right font-mono text-white">{fmt(h.dlt)}</td>
                        <td className="py-2 px-2 border-b border-space-800 text-right font-mono">{pct(h.dlt, SNAPSHOT.supply)}</td>
                        <td className="py-2 px-2 border-b border-space-800 text-right font-mono">{pct(h.dlt, SNAPSHOT.maxSupply)}</td>
                      </tr>
                    ))}
                    <tr>
                      <td className="py-2 px-2 font-mono text-space-500"></td>
                      <td className="py-2 px-2 text-space-500">{SNAPSHOT.holders - TOP_HOLDERS.length} other addresses</td>
                      <td className="py-2 px-2 text-right font-mono text-white">{fmt(rest)}</td>
                      <td className="py-2 px-2 text-right font-mono">{pct(rest, SNAPSHOT.supply)}</td>
                      <td className="py-2 px-2 text-right font-mono">{pct(rest, SNAPSHOT.maxSupply)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm">
                The developer&apos;s address is the one the developer&apos;s own miners pay to; it is listed so anyone can
                follow what happens to those coins.
              </p>
            </Card>

            <Card title="Check it yourself">
              <p>
                Supply at any height is exactly 50 DLT times the number of mined blocks (fees only move existing coins). To replay the whole
                chain and recompute every balance, run the audit from the source repository against a synced node&apos;s data:
              </p>
              <pre className="bg-space-950/80 border border-space-700 rounded-lg p-4 text-xs sm:text-sm font-mono text-crystal-300 overflow-x-auto">
{`git clone ${GITHUB_URL}
cd dilithiumcoin
CHAIN_DIR=~/.dilithium go test -tags chainaudit -run TestChainAudit -v .`}
              </pre>
              <p>
                It checks every block&apos;s proof of work, signatures and rewards, then prints the total supply and the largest
                holders. Any single block or address can also be looked up in the{' '}
                <a href="/explorer" className="text-crystal-400 hover:text-crystal-300">block explorer</a>.
              </p>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
