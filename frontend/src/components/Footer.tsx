import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-glass-border mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-bio-teal to-bio-violet flex items-center justify-center">
                <span className="text-[10px] font-bold text-white font-mono">P</span>
              </div>
              <span className="font-display text-sm font-semibold text-text-primary">PACT</span>
            </div>
            <p className="text-sm text-text-tertiary leading-relaxed max-w-xs">
              Freelance delivery escrow on GenLayer. Work is funded, delivered, and settled under validator consensus.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono text-text-tertiary uppercase tracking-wider mb-3">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://genlayer.com" target="_blank" rel="noopener noreferrer" className="text-sm text-text-secondary hover:text-bio-teal transition-colors inline-flex items-center gap-1">
                  GenLayer <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://testnet-faucet.genlayer.foundation/" target="_blank" rel="noopener noreferrer" className="text-sm text-text-secondary hover:text-bio-teal transition-colors inline-flex items-center gap-1">
                  Testnet Faucet <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://explorer-bradbury.genlayer.com/" target="_blank" rel="noopener noreferrer" className="text-sm text-text-secondary hover:text-bio-teal transition-colors inline-flex items-center gap-1">
                  Bradbury Explorer <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono text-text-tertiary uppercase tracking-wider mb-3">Network</h4>
            <ul className="space-y-2">
              <li className="text-sm text-text-secondary">
                <span className="text-text-tertiary">Network:</span> Bradbury Testnet
              </li>
              <li className="text-sm text-text-secondary">
                <span className="text-text-tertiary">Chain ID:</span>{' '}
                <span className="font-mono">4221</span>
              </li>
              <li className="text-sm text-text-secondary">
                <span className="text-text-tertiary">Mode:</span>{' '}
                <span className="text-bio-amber">Demo Data</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-tertiary">
            Built on GenLayer Bradbury Testnet. Test GEN has no real value.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-xs text-text-tertiary hover:text-text-secondary transition-colors">
              Market
            </Link>
            <Link href="/archive/" className="text-xs text-text-tertiary hover:text-text-secondary transition-colors">
              Archive
            </Link>
            <Link href="/create/" className="text-xs text-text-tertiary hover:text-text-secondary transition-colors">
              Create
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
