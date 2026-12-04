// Release bundles: one per platform, unversioned names so the
// releases/latest/download URL always serves the newest one.
const LATEST = 'https://github.com/luccadimario/dilithiumcoin/releases/latest/download';

export const BUNDLES = [
  { label: 'macOS (Apple Silicon)', file: 'dilithium-macos-arm64.tar.gz' },
  { label: 'macOS (Intel)', file: 'dilithium-macos-amd64.tar.gz' },
  { label: 'Windows', file: 'dilithium-windows-amd64.zip' },
  { label: 'Linux x86_64', file: 'dilithium-linux-amd64.tar.gz' },
  { label: 'Linux ARM64 / Raspberry Pi', file: 'dilithium-linux-arm64.tar.gz' },
].map((b) => ({ ...b, href: `${LATEST}/${b.file}` }));
