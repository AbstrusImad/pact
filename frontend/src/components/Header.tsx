'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet, Copy, ExternalLink, LogOut, ChevronDown, Menu, X } from 'lucide-react';
import { useWallet } from '@/hooks/useWallet';
import { shortAddr, copyToClipboard } from '@/lib/format';

export default function Header() {
  const wallet = useWallet();
  const [menuOpen, setMenuOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (wallet.address) {
      await copyToClipboard(wallet.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-t-0 border-l-0 border-r-0 rounded-none" style={{ borderRadius: 0 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-bio-teal to-bio-violet flex items-center justify-center">
            <span className="text-sm font-bold text-white font-mono">P</span>
          </div>
          <span className="font-display text-lg font-semibold tracking-tight text-text-primary group-hover:text-bio-teal transition-colors">
            PACT
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          <Link href="/" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
            Market
          </Link>
          <Link href="/archive/" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
            Archive
          </Link>
          <Link href="/create/" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
            Create
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-glass-border bg-glass-surface">
            <span className="w-2 h-2 rounded-full bg-bio-teal animate-pulse-slow" />
            <span className="text-xs font-mono text-text-secondary">Bradbury</span>
          </div>

          {wallet.isConnected ? (
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-expanded={menuOpen}
                aria-haspopup="true"
                aria-controls="wallet-menu"
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-glass-border bg-glass-surface hover:border-bio-teal/30 transition-colors"
              >
                <span className={`w-2 h-2 rounded-full ${wallet.isCorrectChain ? 'bg-bio-teal' : 'bg-bio-rose'}`} />
                <span className="text-sm font-mono text-text-primary">{shortAddr(wallet.address!)}</span>
                <ChevronDown className="w-3 h-3 text-text-tertiary" />
              </button>
              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    id="wallet-menu"
                    role="menu"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute right-0 mt-2 w-64 glass-panel p-3 space-y-2"
                  >
                    <div className="px-3 py-2">
                      <p className="text-xs text-text-tertiary mb-1">Connected</p>
                      <p className="text-sm font-mono text-text-primary break-all">{wallet.address}</p>
                    </div>
                    <button
                      role="menuitem"
                      onClick={handleCopy}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 text-sm text-text-secondary transition-colors"
                    >
                      <Copy className="w-4 h-4" />
                      {copied ? 'Copied' : 'Copy address'}
                    </button>
                    <a
                      role="menuitem"
                      href={`https://explorer-bradbury.genlayer.com/address/${wallet.address}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 text-sm text-text-secondary transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View on explorer
                    </a>
                    {!wallet.isCorrectChain && (
                      <button
                        role="menuitem"
                        onClick={wallet.switchChain}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-bio-rose/10 text-sm text-bio-rose transition-colors"
                      >
                        Switch to Bradbury
                      </button>
                    )}
                    <button
                      role="menuitem"
                      onClick={() => { wallet.disconnect(); setMenuOpen(false); }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 text-sm text-bio-rose transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Disconnect
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              onClick={wallet.connect}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-bio-teal to-bio-violet text-sm font-medium text-white hover:opacity-90 transition-opacity"
            >
              <Wallet className="w-4 h-4" />
              <span className="hidden sm:inline">Connect</span>
            </button>
          )}

          <button
            onClick={() => setNavOpen(!navOpen)}
            className="md:hidden p-2 rounded-lg text-text-secondary hover:text-text-primary transition-colors"
            aria-label="Toggle navigation"
            aria-expanded={navOpen}
          >
            {navOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {navOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-glass-border overflow-hidden"
            aria-label="Mobile navigation"
          >
            <div className="px-4 py-3 space-y-1">
              <Link
                href="/"
                onClick={() => setNavOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors"
              >
                Market
              </Link>
              <Link
                href="/archive/"
                onClick={() => setNavOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors"
              >
                Archive
              </Link>
              <Link
                href="/create/"
                onClick={() => setNavOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors"
              >
                Create
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
