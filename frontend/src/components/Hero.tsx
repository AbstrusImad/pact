'use client';

import { motion } from 'framer-motion';
import { BioluminescentCanvas } from './MeshBackground';
import { fromAtto } from '@/lib/format';

interface HeroProps {
  stats: {
    total: number;
    open: number;
    settled: number;
    settledValueAtto: bigint;
    totalValueAtto: bigint;
  };
}

export default function Hero({ stats }: HeroProps) {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <BioluminescentCanvas />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-glass-border bg-glass-surface mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-bio-teal animate-pulse-slow" />
            <span className="text-xs font-mono text-text-secondary tracking-wide uppercase">
              Freelance Delivery Escrow
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            <span className="text-text-primary">Settle work.</span>
            <br />
            <span className="gradient-text">Not arguments.</span>
          </h1>

          <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
            Pact is an escrow protocol for freelancers and clients. Work is funded upfront, delivered with confidence, and settled by AI consensus when the spec is met.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a
              href="/create/"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-bio-teal to-bio-violet text-white font-medium text-sm tracking-wide hover:opacity-90 transition-opacity shadow-glow"
            >
              Create an Escrow
            </a>
            <a
              href="#market"
              className="px-8 py-3.5 rounded-full border border-glass-border bg-glass-surface text-text-primary font-medium text-sm tracking-wide hover:border-bio-teal/30 transition-colors"
            >
              Browse Market
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl mx-auto">
            <StatChip label="Total Pacts" value={String(stats.total)} />
            <StatChip label="Open" value={String(stats.open)} accent="teal" />
            <StatChip label="Settled" value={String(stats.settled)} accent="violet" />
            <StatChip label="Volume" value={`${fromAtto(stats.totalValueAtto, 0)} GEN`} accent="cyan" />
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-abyss-950 to-transparent" />
    </section>
  );
}

function StatChip({ label, value, accent }: { label: string; value: string; accent?: 'teal' | 'violet' | 'cyan' }) {
  const accentClass = accent === 'teal' ? 'text-bio-teal' : accent === 'violet' ? 'text-bio-violet' : accent === 'cyan' ? 'text-bio-cyan' : 'text-text-primary';
  return (
    <div className="glass-panel px-4 py-3 text-center">
      <p className={`text-lg sm:text-xl font-display font-bold tabular ${accentClass}`}>{value}</p>
      <p className="text-xs text-text-tertiary mt-0.5">{label}</p>
    </div>
  );
}
