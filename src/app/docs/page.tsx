'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import StarfieldBackground from '@/components/StarfieldBackground';
import { useReveal } from '@/components/useReveal';
import { DISCORD_URL } from '@/components/links';
import { BUNDLES } from '@/components/downloads';

const RELEASES_URL = 'https://github.com/luccadimario/dilithiumcoin/releases/latest';

function CodeBlock({ children, label }: { children: string; label?: string }) {
  return (
    <div>
      {label && (
        <div className="text-xs font-mono text-space-500 mb-1">{label}</div>
      )}
      <div className="bg-space-950 border border-space-700 rounded-lg px-4 py-2.5 font-mono text-sm text-crystal-400 overflow-x-auto">
        <span className="text-nebula-500 mr-2">$</span>
        {children}
      </div>
    </div>
  );
}

function SectionCard({ title, children, accent = 'crystal' }: { title: string; children: React.ReactNode; accent?: 'crystal' | 'nebula' }) {
  const borderColor = accent === 'crystal' ? 'border-crystal-500/20' : 'border-nebula-500/20';
  return (
    <div className={`card-space p-6 sm:p-8 ${borderColor}`}>
      <h3 className="font-heading text-xl font-bold text-white mb-4 tracking-wide">{title}</h3>
      {children}
    </div>
  );
}

const UNIT_FILE = `[Unit]
Description=Dilithium miner
After=network-online.target
Wants=network-online.target

[Service]
User=YOUR_USER
WorkingDirectory=/home/YOUR_USER/dilithium-linux-amd64
ExecStart=/home/YOUR_USER/dilithium-linux-amd64/dilithium-cpu-gpu-miner --address YOUR_ADDRESS --threads 4
Restart=always
RestartSec=10
Nice=10

[Install]
WantedBy=multi-user.target`;

export default function DocsPage() {
  const overview = useReveal();
  const wallet = useReveal();
  const nodes = useReveal();
  const mining = useReveal();
  const keepRunning = useReveal();
  const gpu = useReveal();
  const pool = useReveal();
  const webMiner = useReveal();
  const cli = useReveal();
  const api = useReveal();

  return (
    <>
      <StarfieldBackground />
      <Navigation />

      <main className="relative z-10">
        {/* Hero */}
        <section className="min-h-[50vh] flex items-center justify-center pt-24 pb-16">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          >
            <div className="inline-block px-4 py-1.5 rounded-full border border-crystal-500/30 bg-crystal-500/5 text-crystal-400 text-xs font-mono tracking-widest uppercase mb-8">
              Documentation
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black tracking-wider mb-6">
              Run. Mine. <span className="text-gradient-crystal">Build.</span>
            </h1>
            <p className="text-space-600 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
              Everything you need to run a Dilithium node, mine DLT in your browser or with CUDA-accelerated GPU mining, or build on the network.
            </p>
            <div className="flex flex-wrap gap-4 justify-center mt-8">
              <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Download Binaries
              </a>
              <a href="https://github.com/luccadimario/dilithiumcoin" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                View Source
              </a>
              <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Get Help on Discord
              </a>
            </div>
          </div>
        </section>

        {/* Quick Nav */}
        <section className="pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-3 justify-center">
              {[
                { label: 'Wallet', href: '#wallet' },
                { label: 'Nodes', href: '#nodes' },
                { label: 'CPU Mining', href: '#mining' },
                { label: 'Keep It Running', href: '#keep-running' },
                { label: 'GPU Mining', href: '#gpu-mining' },
                { label: 'Pool Mining', href: '#pool-mining' },
                { label: 'Web Miner', href: '#web-miner' },
                { label: 'CLI Reference', href: '#cli' },
                { label: 'API', href: '#api' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 rounded-lg bg-space-800/50 border border-space-700 text-space-500 hover:text-crystal-400 hover:border-crystal-500/30 transition-all text-sm font-mono"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="py-16 sm:py-20">
          <div
            ref={overview.ref}
            className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${overview.visible ? 'visible' : ''}`}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-wider mb-6">
              <span className="text-gradient-crystal">Overview</span>
            </h2>
            <p className="text-space-600 leading-relaxed mb-8">
              Dilithium ships as a set of standalone binaries, packaged in one download per platform (buttons below). Everything is also on{' '}
              <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" className="text-crystal-400 hover:underline">
                GitHub Releases
              </a>.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Binary</th>
                    <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Purpose</th>
                    <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Requires Node?</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { binary: 'dilithium', purpose: 'Full node: validates blocks, relays transactions, serves the API', node: 'Is the node' },
                    { binary: 'dilithium-cli', purpose: 'Wallet management, send transactions, check balances', node: 'Connects to a node API' },
                    { binary: 'dilithium-cpu-gpu-miner', purpose: 'Fast CPU miner (recommended). Build it with CUDA for GPU mining', node: 'Embeds one automatically' },
                    { binary: 'dilithium-miner', purpose: 'Simple reference CPU miner (much slower)', node: 'Embeds one automatically' },
                    { binary: 'dilithium-gpu-miner', purpose: 'Rust+CUDA GPU miner (recommended for GPU mining)', node: 'Connects to a node' },
                    { binary: 'Web Miner (WASM)', purpose: 'Browser-based miner at miner.dilithiumcoin.com, no install needed', node: 'Connects to a node or pool' },
                  ].map((row, i) => (
                    <tr key={row.binary} className={i % 2 === 0 ? 'bg-space-900/30' : ''}>
                      <td className="py-3 px-4 text-sm font-mono text-crystal-400 border-b border-space-800">{row.binary}</td>
                      <td className="py-3 px-4 text-sm text-space-600 border-b border-space-800">{row.purpose}</td>
                      <td className="py-3 px-4 text-sm text-space-600 border-b border-space-800">{row.node}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 space-y-3">
              <p className="text-space-600 text-sm">
                Easiest: download the bundle for your platform. It unpacks to a folder with{' '}
                <span className="font-mono text-crystal-400">dilithium</span>, <span className="font-mono text-crystal-400">dilithium-cli</span>,{' '}
                <span className="font-mono text-crystal-400">dilithium-miner</span> and <span className="font-mono text-crystal-400">dilithium-cpu-gpu-miner</span>, ready to run.
              </p>
              <div className="flex flex-wrap gap-2">
                {BUNDLES.map((b) => (
                  <a
                    key={b.file}
                    href={b.href}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-crystal-500/10 border border-crystal-500/30 text-crystal-400 hover:bg-crystal-500/20 hover:border-crystal-500/50 transition-all text-sm font-medium"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3" />
                    </svg>
                    {b.label}
                  </a>
                ))}
              </div>
              <CodeBlock label="Unpack it (macOS example; on Windows, right-click the .zip and Extract All)">tar xzf dilithium-macos-arm64.tar.gz &amp;&amp; cd dilithium-macos-arm64</CodeBlock>
              <CodeBlock label="macOS only, once: allow the downloaded files to run">xattr -dr com.apple.quarantine .</CodeBlock>
              <p className="text-space-600 text-sm pt-2">
                Prefer individual files? Each binary is also in the release on its own (e.g. <span className="font-mono text-crystal-400">dilithium-cli-darwin-arm64</span>). Keep the miner in the same folder as the node, then:
              </p>
              <CodeBlock label="Make them runnable (macOS / Linux)">chmod +x dilithium-*</CodeBlock>
              <CodeBlock label="Give them short names (dilithium-cli-darwin-arm64 → dilithium-cli, etc.)">{'for f in dilithium-*-*64; do mv "$f" "${f%-*-*}"; done'}</CodeBlock>
            </div>
          </div>
        </section>

        {/* Wallet */}
        <section id="wallet" className="py-16 sm:py-20">
          <div
            ref={wallet.ref}
            className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${wallet.visible ? 'visible' : ''}`}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-wider mb-6">
              Create a <span className="text-gradient-crystal">Wallet</span>
            </h2>
            <p className="text-space-600 leading-relaxed mb-6">
              Generate a quantum-safe CRYSTALS-Dilithium keypair with a 24-word recovery phrase. Your address is derived from the public key and used to receive mining rewards and DLT transfers.
            </p>
            <div className="space-y-3">
              <CodeBlock label="Create a new wallet (generates 24-word recovery phrase)">./dilithium-cli init</CodeBlock>
              <CodeBlock label="Restore a wallet from recovery phrase">./dilithium-cli wallet restore</CodeBlock>
              <CodeBlock label="View your address">./dilithium-cli address</CodeBlock>
              <CodeBlock label="Check your balance">./dilithium-cli balance</CodeBlock>
            </div>
            <div className="card-space p-4 mt-6 border-nebula-500/20">
              <p className="text-sm text-space-600">
                <span className="text-nebula-400 font-mono font-bold">Important:</span> When you create a wallet, a <strong className="text-white">24-word recovery phrase</strong> is displayed once. Write it down and store it safely. It is the only way to restore your wallet. You can optionally set a passphrase to encrypt the private key on disk.
              </p>
            </div>
            <div className="card-space p-4 mt-3 border-crystal-500/20">
              <p className="text-sm text-space-600">
                <span className="text-crystal-400 font-mono font-bold">Desktop wallet:</span> The <span className="font-mono text-crystal-400">dilithium-wallet</span> GUI app provides the same seed phrase creation and restore flow with a graphical interface.
              </p>
            </div>
            <div className="card-space p-4 mt-3 border-crystal-500/20">
              <p className="text-sm text-space-600">
                <span className="text-crystal-400 font-mono font-bold">PWA wallet:</span> A progressive web app is also available at <a href="https://wallet.dilithiumcoin.com" className="text-crystal-400 hover:text-crystal-300 transition-colors font-mono">wallet.dilithiumcoin.com</a>. Use it from any browser to create wallets, check balances, and send DLT without installing anything.
              </p>
            </div>
          </div>
        </section>

        {/* Running a Node */}
        <section id="nodes" className="py-16 sm:py-20">
          <div
            ref={nodes.ref}
            className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${nodes.visible ? 'visible' : ''}`}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-wider mb-4">
              Running a <span className="text-gradient-crystal">Node</span>
            </h2>
            <p className="text-space-600 leading-relaxed mb-8">
              Nodes form the backbone of the Dilithium network. They validate transactions, relay blocks, and serve the REST API. You can run a standalone node or let a miner start an embedded one automatically.
            </p>

            <div className="space-y-6">
              <SectionCard title="Standalone Node">
                <p className="text-space-600 text-sm mb-4">
                  Run a full node to support the network. It connects to seed nodes automatically and syncs the blockchain.
                </p>
                <div className="space-y-3">
                  <CodeBlock label="Start a node">./dilithium --port 1701 --api-port 8001</CodeBlock>
                  <CodeBlock label="Start a node with auto-mining">./dilithium --port 1701 --api-port 8001 --auto-mine --miner YOUR_ADDRESS</CodeBlock>
                  <CodeBlock label="Connect to a specific peer">./dilithium --port 1701 --api-port 8001 --connect 192.168.1.10:1701</CodeBlock>
                </div>
              </SectionCard>

              <SectionCard title="Embedded Node (via Miner)">
                <p className="text-space-600 text-sm mb-4">
                  Both <span className="font-mono text-crystal-400">dilithium-miner</span> and <span className="font-mono text-crystal-400">dilithium-cpu-gpu-miner</span> automatically
                  start an embedded node when you don&apos;t specify <span className="font-mono text-crystal-400">--node</span>. Just place the <span className="font-mono text-crystal-400">dilithium</span> binary
                  in the same directory as the miner.
                </p>
                <CodeBlock>./dilithium-cpu-gpu-miner --address YOUR_ADDRESS</CodeBlock>
              </SectionCard>

              <SectionCard title="External Node">
                <p className="text-space-600 text-sm mb-4">
                  Point any miner at an existing node&apos;s API. Useful when you want to run the node and miner separately, or mine against a remote node.
                </p>
                <div className="space-y-3">
                  <CodeBlock label="Miner connecting to local node">./dilithium-cpu-gpu-miner --no-node --node http://localhost:8001 --address YOUR_ADDRESS</CodeBlock>
                  <CodeBlock label="GPU miner connecting to remote node">./dilithium-gpu-miner --node http://your-node:8001 --address YOUR_ADDRESS</CodeBlock>
                </div>
              </SectionCard>

              <div className="overflow-x-auto">
                <h4 className="font-heading text-sm font-semibold text-white tracking-wider uppercase mb-3">Node Flags</h4>
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Flag</th>
                      <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Default</th>
                      <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { flag: '--port', def: '1701', desc: 'P2P port for peer connections' },
                      { flag: '--api-port', def: '8001', desc: 'HTTP API port' },
                      { flag: '--connect', def: '', desc: 'Peer address to connect to (e.g., 192.168.1.10:1701)' },
                      { flag: '--auto-mine', def: 'false', desc: 'Mine blocks automatically' },
                      { flag: '--miner', def: '', desc: 'Wallet address for mining rewards' },
                      { flag: '--data-dir', def: '', desc: 'Data directory path' },
                      { flag: '--no-seeds', def: 'false', desc: 'Don\'t connect to seed nodes (for local testing)' },
                    ].map((row, i) => (
                      <tr key={row.flag} className={i % 2 === 0 ? 'bg-space-900/30' : ''}>
                        <td className="py-2 px-4 text-sm font-mono text-crystal-400 border-b border-space-800">{row.flag}</td>
                        <td className="py-2 px-4 text-sm font-mono text-space-600 border-b border-space-800">{row.def || '—'}</td>
                        <td className="py-2 px-4 text-sm text-space-600 border-b border-space-800">{row.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* CPU Mining */}
        <section id="mining" className="py-16 sm:py-20">
          <div
            ref={mining.ref}
            className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${mining.visible ? 'visible' : ''}`}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-wider mb-4">
              CPU <span className="text-gradient-crystal">Mining</span>
            </h2>
            <p className="text-space-600 leading-relaxed mb-8">
              Use <span className="font-mono text-crystal-400">dilithium-cpu-gpu-miner</span>: it is the fast CPU miner (about 18x faster than the simple
              <span className="font-mono text-crystal-400"> dilithium-miner</span>). It starts an embedded node unless you point it at an existing one,
              and prints its hashrate as it runs.
            </p>

            <div className="space-y-6">
              <SectionCard title="Quick Start">
                <div className="space-y-3">
                  <CodeBlock label="Solo mine (embedded node)">./dilithium-cpu-gpu-miner --address YOUR_ADDRESS</CodeBlock>
                  <CodeBlock label="Choose how many CPU threads to use">./dilithium-cpu-gpu-miner --address YOUR_ADDRESS --threads 8</CodeBlock>
                  <CodeBlock label="Mine against an existing node">./dilithium-cpu-gpu-miner --no-node --node http://localhost:8001 --address YOUR_ADDRESS</CodeBlock>
                  <CodeBlock label="Measure your hashrate">./dilithium-cpu-gpu-miner --benchmark</CodeBlock>
                </div>
              </SectionCard>

              <div className="card-space p-5 border-nebula-500/30" id="mining-address">
                <h4 className="font-heading text-sm font-semibold text-white tracking-wider uppercase mb-3">Your mining address</h4>
                <p className="text-sm text-space-600 leading-relaxed mb-3">
                  The wallet shows your address as <span className="font-mono text-crystal-400">dlt1</span> + 40 characters + a 4-character checksum.
                  The same address also has a raw form: just the 40 characters in the middle, without <span className="font-mono text-crystal-400">dlt1</span> and the last 4.
                </p>
                <ul className="text-sm text-space-600 leading-relaxed list-disc pl-5 space-y-1 mb-3">
                  <li><strong className="text-white">Miners v4.4.3 and newer:</strong> either form works; they always pay the raw form.</li>
                  <li>
                    <strong className="text-white">Miners older than v4.4.3: use the raw form.</strong> Rewards they pay to the{' '}
                    <span className="font-mono text-crystal-400">dlt1</span> form are recorded under that text and cannot be spent.
                    Upgrading is the simplest fix.
                  </li>
                </ul>
<pre className="bg-space-950 border border-space-700 rounded-lg px-4 py-3 font-mono text-xs sm:text-sm text-crystal-400 overflow-x-auto">
{`dlt1 6a4b8a3449e175a458968c17fcd1056e425fd117 2bc1   <- what the wallet shows (no spaces)
     6a4b8a3449e175a458968c17fcd1056e425fd117        <- raw form`}
                </pre>
                <p className="text-sm text-space-600 mt-3">
                  From v4.5.0, <span className="font-mono text-crystal-400">dilithium-cli address --raw</span> prints the raw form directly.
                </p>
                <p className="text-xs text-space-500 mt-3">
                  Rewards already paid to a dlt1 address will become spendable with the v4.5.0 network upgrade.
                </p>
              </div>

              <div className="overflow-x-auto">
                <h4 className="font-heading text-sm font-semibold text-white tracking-wider uppercase mb-3">Miner Flags</h4>
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Flag</th>
                      <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Default</th>
                      <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { flag: '--address', def: '(from wallet)', desc: 'Reward address, dlt1 or raw form (dilithium-miner calls this --miner)' },
                      { flag: '--node', def: '(embedded)', desc: 'Node API URL' },
                      { flag: '--no-node', def: 'false', desc: 'Disable embedded node (requires --node)' },
                      { flag: '--threads', def: 'all cores', desc: 'Number of CPU mining threads' },
                      { flag: '--wallet', def: '~/.dilithium/wallet', desc: 'Wallet directory to read the address from' },
                      { flag: '--benchmark', def: 'false', desc: 'Measure your hashrate and exit' },
                    ].map((row, i) => (
                      <tr key={row.flag} className={i % 2 === 0 ? 'bg-space-900/30' : ''}>
                        <td className="py-2 px-4 text-sm font-mono text-crystal-400 border-b border-space-800">{row.flag}</td>
                        <td className="py-2 px-4 text-sm font-mono text-space-600 border-b border-space-800">{row.def || '—'}</td>
                        <td className="py-2 px-4 text-sm text-space-600 border-b border-space-800">{row.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Keep It Running */}
        <section id="keep-running" className="py-16 sm:py-20">
          <div
            ref={keepRunning.ref}
            className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${keepRunning.visible ? 'visible' : ''}`}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-wider mb-4">
              Keep It <span className="text-gradient-crystal">Running</span>
            </h2>
            <p className="text-space-600 leading-relaxed mb-8">
              The miner and its node run in the terminal you start them from. If your computer sleeps, they pause and
              pick back up on their own when it wakes (the node reconnects and catches up within a minute or so).
              Closing the terminal, or losing an SSH connection, stops them. Pick the setup that fits your machine.
            </p>

            <div className="space-y-6">
              <SectionCard title="Laptop or Desktop">
                <p className="text-space-600 text-sm mb-4">
                  Leave the terminal window open while you mine. On macOS, put <span className="font-mono text-crystal-400">caffeinate -i</span> in
                  front of the command to keep the Mac awake while the miner runs. On Windows, set sleep to &ldquo;Never&rdquo; while plugged in
                  (Settings, System, Power).
                </p>
                <CodeBlock label="macOS: mine without the Mac going to sleep">caffeinate -i ./dilithium-cpu-gpu-miner --address YOUR_ADDRESS --threads 4</CodeBlock>
              </SectionCard>

              <SectionCard title="Server over SSH (tmux)">
                <p className="text-space-600 text-sm mb-4">
                  Start the miner inside <span className="font-mono text-crystal-400">tmux</span> (or <span className="font-mono text-crystal-400">screen</span>)
                  so it keeps running after you disconnect.
                </p>
                <div className="space-y-3">
                  <CodeBlock label="Open a session that survives disconnects">tmux new -s dilithium</CodeBlock>
                  <CodeBlock label="Start mining inside it">./dilithium-cpu-gpu-miner --address YOUR_ADDRESS --threads 4</CodeBlock>
                  <CodeBlock label="Leave it running: press Ctrl-B, then D. Come back later with">tmux attach -t dilithium</CodeBlock>
                </div>
              </SectionCard>

              <SectionCard title="Always-On Machines (systemd)">
                <p className="text-space-600 text-sm mb-4">
                  On a Linux server or Raspberry Pi, run the miner as a service: it starts at boot and restarts itself if it ever
                  stops. Replace <span className="font-mono text-crystal-400">YOUR_USER</span>, the folder (use{' '}
                  <span className="font-mono text-crystal-400">dilithium-linux-arm64</span> on a Pi) and{' '}
                  <span className="font-mono text-crystal-400">YOUR_ADDRESS</span>, and save it as{' '}
                  <span className="font-mono text-crystal-400">/etc/systemd/system/dilithium-miner.service</span>:
                </p>
                <pre className="bg-space-950 border border-space-700 rounded-lg px-4 py-3 font-mono text-sm text-crystal-400 overflow-x-auto mb-4">{UNIT_FILE}</pre>
                <div className="space-y-3">
                  <CodeBlock label="Start it now and at every boot">sudo systemctl enable --now dilithium-miner</CodeBlock>
                  <CodeBlock label="Watch its output">journalctl -u dilithium-miner -f</CodeBlock>
                </div>
                <p className="text-space-600 text-sm mt-4">
                  On a Raspberry Pi, keep an eye on temperature (<span className="font-mono text-crystal-400">vcgencmd measure_temp</span>) and use
                  fewer threads if it runs hot.
                </p>
              </SectionCard>
            </div>
          </div>
        </section>

        {/* GPU Mining */}
        <section id="gpu-mining" className="py-16 sm:py-20">
          <div
            ref={gpu.ref}
            className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${gpu.visible ? 'visible' : ''}`}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-wider mb-4">
              GPU <span className="text-gradient-nebula">Mining</span>
            </h2>
            <p className="text-space-600 leading-relaxed mb-8">
              GPU mining uses NVIDIA CUDA for massively parallel SHA-256 hashing, up to 100x faster than CPU mining.
              The Rust+CUDA miner is recommended for maximum performance.
            </p>

            <div className="space-y-6">
              <SectionCard title="Rust+CUDA Miner (Recommended)" accent="nebula">
                <p className="text-space-600 text-sm mb-4">
                  The <span className="font-mono text-crystal-400">dilithium-gpu-miner</span> is a dedicated Rust+CUDA GPU miner for maximum hashrate.
                  Requires{' '}
                  <a href="https://www.rust-lang.org/tools/install" target="_blank" rel="noopener noreferrer" className="text-crystal-400 hover:underline">Rust</a>{' '}and the{' '}
                  <a href="https://developer.nvidia.com/cuda-toolkit" target="_blank" rel="noopener noreferrer" className="text-crystal-400 hover:underline">CUDA Toolkit</a>.
                </p>
                <div className="space-y-3">
                  <CodeBlock label="Build from source">cd cmd/dilithium-gpu-miner && cargo build --release</CodeBlock>
                  <CodeBlock label="Run">./dilithium-gpu-miner --address YOUR_ADDRESS --node http://localhost:8001</CodeBlock>
                  <CodeBlock label="Select GPU device and batch size">./dilithium-gpu-miner --address YOUR_ADDRESS --device 0 --batch-size 134217728</CodeBlock>
                </div>
              </SectionCard>

              <SectionCard title="Go CPU/GPU Miner with CUDA" accent="nebula">
                <p className="text-space-600 text-sm mb-4">
                  The <span className="font-mono text-crystal-400">dilithium-cpu-gpu-miner</span> runs in optimized CPU mode out of the box.
                  For GPU acceleration, copy <span className="font-mono text-crystal-400">cmd/dilithium-cpu-gpu-miner/</span> to your GPU machine and build with CUDA.
                </p>
                <div className="space-y-3">
                  <CodeBlock label="CPU mode (pre-built binary)">./dilithium-cpu-gpu-miner --address YOUR_ADDRESS</CodeBlock>
                  <CodeBlock label="Build with CUDA">cd cmd/dilithium-cpu-gpu-miner && make gpu SM=86</CodeBlock>
                  <CodeBlock label="Run with GPU acceleration">./dilithium-cpu-gpu-miner --gpu --address YOUR_ADDRESS</CodeBlock>
                </div>
              </SectionCard>

              <div>
                <h4 className="font-heading text-sm font-semibold text-white tracking-wider uppercase mb-3">CUDA SM Architecture</h4>
                <p className="text-space-600 text-sm mb-4">
                  Set <span className="font-mono text-crystal-400">SM=</span> to match your GPU generation. Find yours with: <span className="font-mono text-crystal-400">nvidia-smi --query-gpu=compute_cap --format=csv</span>
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr>
                        <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">SM</th>
                        <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Generation</th>
                        <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Example GPUs</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { sm: '75', gen: 'Turing', gpus: 'RTX 2060, 2070, 2080' },
                        { sm: '80', gen: 'Ampere', gpus: 'A100, RTX 3090 (desktop)' },
                        { sm: '86', gen: 'Ampere', gpus: 'RTX 3060, 3070, 3080 (laptop)' },
                        { sm: '89', gen: 'Ada Lovelace', gpus: 'RTX 4060, 4070, 4080, 4090' },
                        { sm: '90', gen: 'Hopper', gpus: 'H100, H200' },
                      ].map((row, i) => (
                        <tr key={row.sm} className={i % 2 === 0 ? 'bg-space-900/30' : ''}>
                          <td className="py-2 px-4 text-sm font-mono text-nebula-400 border-b border-space-800">{row.sm}</td>
                          <td className="py-2 px-4 text-sm text-white border-b border-space-800">{row.gen}</td>
                          <td className="py-2 px-4 text-sm text-space-600 border-b border-space-800">{row.gpus}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h4 className="font-heading text-sm font-semibold text-white tracking-wider uppercase mb-3">Performance</h4>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr>
                        <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Hardware</th>
                        <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Mode</th>
                        <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Hashrate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { hw: 'Apple M2 (8 threads)', mode: 'CPU, dilithium-cpu-gpu-miner', rate: '~92 MH/s' },
                        { hw: 'Raspberry Pi 5 (4 threads)', mode: 'CPU, dilithium-cpu-gpu-miner', rate: '~21 MH/s' },
                        { hw: 'Apple M2 (4 threads)', mode: 'CPU, dilithium-miner', rate: '~5 MH/s' },
                      ].map((row, i) => (
                        <tr key={row.hw} className={i % 2 === 0 ? 'bg-space-900/30' : ''}>
                          <td className="py-2 px-4 text-sm text-white border-b border-space-800">{row.hw}</td>
                          <td className="py-2 px-4 text-sm font-mono text-space-600 border-b border-space-800">{row.mode}</td>
                          <td className="py-2 px-4 text-sm font-mono text-crystal-400 border-b border-space-800">{row.rate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-space-600 text-sm mt-3">
                  Measured with v4.4.2. Run <span className="font-mono text-crystal-400">./dilithium-cpu-gpu-miner --benchmark</span> to measure your own hardware. GPU figures depend on the card and build; post yours in the Discord.
                </p>
              </div>

              <div className="overflow-x-auto">
                <h4 className="font-heading text-sm font-semibold text-white tracking-wider uppercase mb-3">CPU/GPU Miner Flags</h4>
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Flag</th>
                      <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Default</th>
                      <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { flag: '--address', def: 'auto-detect', desc: 'Mining reward address' },
                      { flag: '--wallet', def: '~/.dilithium/wallet', desc: 'Wallet directory for auto-detection' },
                      { flag: '--node', def: '(embedded)', desc: 'Node API URL' },
                      { flag: '--no-node', def: 'false', desc: 'Disable embedded node (requires --node)' },
                      { flag: '--peer', def: '', desc: 'Seed peer for embedded node' },
                      { flag: '--threads', def: 'all CPUs', desc: 'CPU mining thread count' },
                      { flag: '--gpu', def: 'false', desc: 'Enable NVIDIA GPU mining (requires CUDA build)' },
                      { flag: '--device', def: '0', desc: 'GPU device ID' },
                      { flag: '--batch-size', def: '67108864', desc: 'Nonces per GPU kernel launch' },
                      { flag: '--pool', def: '', desc: 'Pool address (host:port)' },
                      { flag: '--benchmark', def: 'false', desc: 'Run hashrate benchmark and exit' },
                    ].map((row, i) => (
                      <tr key={row.flag} className={i % 2 === 0 ? 'bg-space-900/30' : ''}>
                        <td className="py-2 px-4 text-sm font-mono text-crystal-400 border-b border-space-800">{row.flag}</td>
                        <td className="py-2 px-4 text-sm font-mono text-space-600 border-b border-space-800">{row.def || '—'}</td>
                        <td className="py-2 px-4 text-sm text-space-600 border-b border-space-800">{row.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="card-space p-4 border-nebula-500/20">
                <p className="text-sm text-space-600">
                  <span className="text-nebula-400 font-mono font-bold">Troubleshooting:</span>{' '}
                  &ldquo;GPU mining not available&rdquo; means the binary was built without CUDA. Rebuild with <span className="font-mono text-crystal-400">make gpu</span>.{' '}
                  &ldquo;No kernel image available&rdquo; means SM architecture mismatch. Rebuild with the correct <span className="font-mono text-crystal-400">SM=</span> value.
                </p>
                <p className="text-sm text-space-600 mt-2">
                  &ldquo;Block reward pays dlt1&hellip;&rdquo; means your miner is older than v4.4.3 and was given the dlt1 form of your address.
                  Upgrade the miner, or pass the raw 40-character form (see <a href="#mining-address" className="text-crystal-400 hover:text-crystal-300">Your mining address</a>).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pool Mining */}
        <section id="pool-mining" className="py-16 sm:py-20">
          <div
            ref={pool.ref}
            className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${pool.visible ? 'visible' : ''}`}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-wider mb-4">
              Pool <span className="text-gradient-crystal">Mining</span>
            </h2>
            <p className="text-space-600 leading-relaxed mb-8">
              Pool mining combines hashpower from multiple miners for more consistent rewards. Supported by both the CPU miner and GPU miner.
            </p>

            <div className="space-y-6">
              <SectionCard title="Connect to a Pool">
                <div className="space-y-3">
                  <CodeBlock label="CPU pool mining">./dilithium-cpu-gpu-miner --pool pool.example.com:3333 --address YOUR_ADDRESS</CodeBlock>
                  <CodeBlock label="GPU pool mining">./dilithium-cpu-gpu-miner --pool pool.example.com:3333 --address YOUR_ADDRESS --gpu</CodeBlock>
                </div>
              </SectionCard>
            </div>
          </div>
        </section>

        {/* Web Miner */}
        <section id="web-miner" className="py-16 sm:py-20">
          <div
            ref={webMiner.ref}
            className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${webMiner.visible ? 'visible' : ''}`}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-wider mb-4">
              Web <span className="text-gradient-crystal">Miner</span>
            </h2>
            <p className="text-space-600 leading-relaxed mb-8">
              Mine Dilithium directly in your browser. No download, no install. The web miner runs a WASM-compiled SHA-256 engine across multiple Web Worker threads, supporting both solo and pool mining.
            </p>

            <div className="space-y-6">
              <SectionCard title="Quick Start">
                <p className="text-space-600 text-sm mb-4">
                  Visit{' '}
                  <a href="https://miner.dilithiumcoin.com" target="_blank" rel="noopener noreferrer" className="text-crystal-400 hover:underline font-mono">
                    miner.dilithiumcoin.com
                  </a>{' '}
                  in any modern browser. Enter your wallet address, choose solo or pool mode, set your thread count, and click <strong className="text-white">Start Mining</strong>.
                </p>
                <ol className="space-y-2 text-sm text-space-600 list-decimal list-inside">
                  <li>Enter your Dilithium wallet address in the <strong className="text-white">Address</strong> field</li>
                  <li>Choose <strong className="text-white">Solo</strong> (connects to a node) or <strong className="text-white">Pool</strong> (connects to a pool)</li>
                  <li>Set the thread count (defaults to all available CPU cores)</li>
                  <li>Click <strong className="text-white">Start Mining</strong> and the browser mines continuously in the background</li>
                </ol>
              </SectionCard>

              <SectionCard title="Solo Mining">
                <p className="text-space-600 text-sm mb-4">
                  In solo mode, the web miner connects to a Dilithium node&apos;s REST API to fetch block templates and submit solved blocks. You can point it at any publicly accessible node, or run your own.
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr>
                        <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Field</th>
                        <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { field: 'Node URL', desc: 'Full URL of a Dilithium node API (e.g., http://your-node:8001)' },
                        { field: 'Address', desc: 'Your wallet address to receive mining rewards' },
                        { field: 'Threads', desc: 'Number of Web Worker threads to use for hashing' },
                      ].map((row, i) => (
                        <tr key={row.field} className={i % 2 === 0 ? 'bg-space-900/30' : ''}>
                          <td className="py-2 px-4 text-sm font-mono text-crystal-400 border-b border-space-800">{row.field}</td>
                          <td className="py-2 px-4 text-sm text-space-600 border-b border-space-800">{row.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </SectionCard>

              <SectionCard title="Pool Mining">
                <p className="text-space-600 text-sm mb-4">
                  In pool mode, the web miner connects to a Dilithium Stratum V1 pool. Work is distributed from the pool server and shares are submitted back. Pool mining gives more consistent payouts than solo mining.
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr>
                        <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Field</th>
                        <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { field: 'Pool URL', desc: 'WebSocket URL of a Dilithium pool (e.g., ws://pool.example.com:3333)' },
                        { field: 'Address', desc: 'Your wallet address for payout' },
                        { field: 'Threads', desc: 'Number of Web Worker threads' },
                      ].map((row, i) => (
                        <tr key={row.field} className={i % 2 === 0 ? 'bg-space-900/30' : ''}>
                          <td className="py-2 px-4 text-sm font-mono text-crystal-400 border-b border-space-800">{row.field}</td>
                          <td className="py-2 px-4 text-sm text-space-600 border-b border-space-800">{row.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </SectionCard>

              <div className="card-space p-4 border-crystal-500/20">
                <p className="text-sm text-space-600">
                  <span className="text-crystal-400 font-mono font-bold">Performance:</span>{' '}
                  Browser-based WASM mining is slower than native binaries; expect roughly 5–20 MH/s depending on hardware. For serious mining, use the native CPU or GPU miners. The web miner is ideal for casual participation or testing without installing software.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CLI Reference */}
        <section id="cli" className="py-16 sm:py-20">
          <div
            ref={cli.ref}
            className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${cli.visible ? 'visible' : ''}`}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-wider mb-4">
              CLI <span className="text-gradient-crystal">Reference</span>
            </h2>
            <p className="text-space-600 leading-relaxed mb-8">
              The <span className="font-mono text-crystal-400">dilithium-cli</span> tool manages wallets and submits transactions.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Command</th>
                    <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { cmd: 'init', desc: 'Create a new wallet with 24-word recovery phrase' },
                    { cmd: 'wallet restore', desc: 'Restore wallet from a recovery phrase' },
                    { cmd: 'wallet info', desc: 'Display wallet details' },
                    { cmd: 'wallet export', desc: 'Export wallet private key' },
                    { cmd: 'address', desc: 'Show your wallet address' },
                    { cmd: 'balance', desc: 'Check wallet balance' },
                    { cmd: 'send <addr> <amount>', desc: 'Send DLT to an address' },
                    { cmd: 'send <addr> <amount> --fee F', desc: 'Send DLT with a custom fee (min: 0.0001 DLT)' },
                    { cmd: 'tx sign [flags]', desc: 'Sign a transaction' },
                    { cmd: 'status', desc: 'Show node status' },
                    { cmd: 'peers', desc: 'List connected peers' },
                    { cmd: 'mempool', desc: 'View pending transactions' },
                  ].map((row, i) => (
                    <tr key={row.cmd} className={i % 2 === 0 ? 'bg-space-900/30' : ''}>
                      <td className="py-2 px-4 text-sm font-mono text-crystal-400 border-b border-space-800 whitespace-nowrap">dilithium-cli {row.cmd}</td>
                      <td className="py-2 px-4 text-sm text-space-600 border-b border-space-800">{row.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* API */}
        <section id="api" className="py-16 sm:py-20">
          <div
            ref={api.ref}
            className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${api.visible ? 'visible' : ''}`}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-wider mb-4">
              REST <span className="text-gradient-crystal">API</span>
            </h2>
            <p className="text-space-600 leading-relaxed mb-8">
              Every node exposes an HTTP API for querying the blockchain, submitting transactions, and managing peers.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Method</th>
                    <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Endpoint</th>
                    <th className="text-left text-xs font-mono text-space-500 uppercase tracking-widest py-3 px-4 border-b border-space-700">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { method: 'GET', endpoint: '/status', desc: 'Node status, height, difficulty, hashrate' },
                    { method: 'GET', endpoint: '/chain', desc: 'Full blockchain (paginated with ?limit=N&page=P)' },
                    { method: 'GET', endpoint: '/stats', desc: 'Explorer statistics: height, difficulty, hashrate, supply, mempool, peers' },
                    { method: 'GET', endpoint: '/block?index=N', desc: 'Single block details by index' },
                    { method: 'GET', endpoint: '/explorer/address?addr=ADDR', desc: 'Address balance, transaction history' },
                    { method: 'GET', endpoint: '/peers', desc: 'Connected peers' },
                    { method: 'GET', endpoint: '/mempool', desc: 'Pending transactions' },
                    { method: 'POST', endpoint: '/transaction', desc: 'Submit a signed transaction (supports optional fee field)' },
                    { method: 'POST', endpoint: '/mine?miner=ADDR', desc: 'Manually mine a block' },
                    { method: 'POST', endpoint: '/add-peer?address=IP:PORT', desc: 'Connect to a peer' },
                  ].map((row, i) => (
                    <tr key={row.endpoint} className={i % 2 === 0 ? 'bg-space-900/30' : ''}>
                      <td className="py-2 px-4 text-sm font-mono text-nebula-400 border-b border-space-800">{row.method}</td>
                      <td className="py-2 px-4 text-sm font-mono text-crystal-400 border-b border-space-800">{row.endpoint}</td>
                      <td className="py-2 px-4 text-sm text-space-600 border-b border-space-800">{row.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 space-y-3">
              <CodeBlock label="Check node status">curl http://localhost:8001/status</CodeBlock>
              <CodeBlock label="Explorer stats (hashrate, supply, etc.)">curl http://localhost:8001/stats</CodeBlock>
              <CodeBlock label="Look up an address">{'curl http://localhost:8001/explorer/address?addr=YOUR_ADDRESS'}</CodeBlock>
              <CodeBlock label="Get a specific block">curl http://localhost:8001/block?index=100</CodeBlock>
              <CodeBlock label="Send with fee">{'./dilithium-cli send <address> 10 --fee 0.0001'}</CodeBlock>
              <CodeBlock label="View mempool">curl http://localhost:8001/mempool</CodeBlock>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
