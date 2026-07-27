'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import StatusChip from '@/components/StatusChip';
import { getDemoEscrows, type EscrowRecord } from '@/lib/demo';
import { formatGEN, formatDate, fromAtto } from '@/lib/format';
import { useState, useMemo } from 'react';

type SortKey = 'date' | 'amount' | 'status';
type SortDir = 'asc' | 'desc';

const STATUS_ORDER = { open: 0, progress: 1, review: 2, disputed: 3, settled: 4, expired: 5 };

export default function ArchivePage() {
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const records = useMemo(() => {
    const all = getDemoEscrows();
    return all.sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'date') {
        cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      } else if (sortKey === 'amount') {
        cmp = Number(a.amountAtto - b.amountAtto);
      } else if (sortKey === 'status') {
        cmp = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const totalVolume = records.reduce((sum, r) => sum + r.amountAtto, 0n);
  const settledCount = records.filter((r) => r.status === 'settled').length;
  const disputedCount = records.filter((r) => r.status === 'disputed').length;
  const avgScore = (() => {
    const scored = records.filter((r) => r.verdict);
    if (scored.length === 0) return 0;
    return Math.round(scored.reduce((sum, r) => sum + (r.verdict?.score ?? 0), 0) / scored.length);
  })();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to market
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="font-display text-3xl font-bold tracking-tight text-text-primary mb-2">
          Archive
        </h1>
        <p className="text-text-secondary mb-8">
          Complete record of all pacts, open and settled.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="glass-panel p-4">
            <p className="text-xs text-text-tertiary mb-1">Total Volume</p>
            <p className="font-display text-lg font-bold text-text-primary tabular">{fromAtto(totalVolume, 0)} GEN</p>
          </div>
          <div className="glass-panel p-4">
            <p className="text-xs text-text-tertiary mb-1">Settled</p>
            <p className="font-display text-lg font-bold text-bio-teal tabular">{settledCount}</p>
          </div>
          <div className="glass-panel p-4">
            <p className="text-xs text-text-tertiary mb-1">Disputed</p>
            <p className="font-display text-lg font-bold text-bio-rose tabular">{disputedCount}</p>
          </div>
          <div className="glass-panel p-4">
            <p className="text-xs text-text-tertiary mb-1">Avg Score</p>
            <p className="font-display text-lg font-bold text-bio-violet tabular">{avgScore}/100</p>
          </div>
        </div>

        <div className="glass-panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-glass-border">
                  <th className="text-left px-4 py-3 text-xs font-mono text-text-tertiary uppercase tracking-wider">
                    Escrow
                  </th>
                  <th
                    className="text-left px-4 py-3 text-xs font-mono text-text-tertiary uppercase tracking-wider cursor-pointer hover:text-text-secondary transition-colors"
                    onClick={() => toggleSort('status')}
                    aria-sort={sortKey === 'status' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
                  >
                    <span className="flex items-center gap-1">
                      Status
                      {sortKey === 'status' && <SortArrow dir={sortDir} />}
                    </span>
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-mono text-text-tertiary uppercase tracking-wider">
                    Client
                  </th>
                  <th
                    className="text-right px-4 py-3 text-xs font-mono text-text-tertiary uppercase tracking-wider cursor-pointer hover:text-text-secondary transition-colors"
                    onClick={() => toggleSort('amount')}
                    aria-sort={sortKey === 'amount' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
                  >
                    <span className="flex items-center justify-end gap-1">
                      Amount
                      {sortKey === 'amount' && <SortArrow dir={sortDir} />}
                    </span>
                  </th>
                  <th
                    className="text-right px-4 py-3 text-xs font-mono text-text-tertiary uppercase tracking-wider cursor-pointer hover:text-text-secondary transition-colors"
                    onClick={() => toggleSort('date')}
                    aria-sort={sortKey === 'date' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
                  >
                    <span className="flex items-center justify-end gap-1">
                      Created
                      {sortKey === 'date' && <SortArrow dir={sortDir} />}
                    </span>
                  </th>
                  <th className="w-10 px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {records.map((r, i) => (
                  <tr
                    key={r.id}
                    className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-4 py-3">
                      <Link href={`/escrow/?id=${r.id}`} className="group">
                        <p className="font-medium text-text-primary group-hover:text-bio-teal transition-colors">{r.title}</p>
                        <p className="text-xs text-text-tertiary font-mono mt-0.5">{r.id} / {r.category}</p>
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <StatusChip status={r.status} />
                    </td>
                    <td className="px-4 py-3 text-text-secondary">{r.clientName}</td>
                    <td className="px-4 py-3 text-right font-mono text-bio-teal tabular">{formatGEN(r.amount)}</td>
                    <td className="px-4 py-3 text-right text-text-tertiary">{formatDate(r.createdAt)}</td>
                    <td className="px-4 py-3">
                      <Link href={`/escrow/?id=${r.id}`} className="text-text-tertiary hover:text-bio-teal transition-colors">
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function SortArrow({ dir }: { dir: SortDir }) {
  return (
    <span className="text-bio-teal">{dir === 'asc' ? '↑' : '↓'}</span>
  );
}
