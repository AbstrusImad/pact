'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, ArrowUpRight } from 'lucide-react';
import StatusChip from './StatusChip';
import { formatGEN, timeAgo, shortAddr, daysUntil } from '@/lib/format';
import type { EscrowRecord } from '@/lib/demo';

interface EscrowCardProps {
  escrow: EscrowRecord;
  index?: number;
}

export default function EscrowCard({ escrow, index = 0 }: EscrowCardProps) {
  const remaining = daysUntil(escrow.deadline);
  const deadlineText = remaining > 0 ? `${remaining}d remaining` : remaining === 0 ? 'Due today' : 'Past deadline';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link
        href={`/escrow/?id=${escrow.id}`}
        className="block glass-panel glass-panel-hover p-5 transition-all duration-300 group"
      >
        <div className="flex items-start justify-between mb-3">
          <StatusChip status={escrow.status} />
          <ArrowUpRight className="w-4 h-4 text-text-tertiary opacity-0 group-hover:opacity-100 group-hover:text-bio-teal transition-all" />
        </div>

        <h3 className="font-display text-base font-semibold text-text-primary mb-1.5 group-hover:text-bio-teal transition-colors">
          {escrow.title}
        </h3>
        <p className="text-sm text-text-secondary line-clamp-2 mb-4">
          {escrow.description}
        </p>

        <div className="flex items-center justify-between text-xs text-text-tertiary">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-bio-teal tabular font-medium">
              {formatGEN(escrow.amount)}
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-white/5 text-text-tertiary">
            {escrow.category}
          </span>
        </div>

        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-text-tertiary">
          <span className="font-mono">{escrow.clientName}</span>
          {escrow.status === 'open' ? (
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {deadlineText}
            </span>
          ) : escrow.status === 'settled' && escrow.verdict ? (
            <span className={escrow.verdict.decision === 'APPROVE' ? 'text-bio-teal' : 'text-bio-rose'}>
              {escrow.verdict.decision} ({escrow.verdict.score})
            </span>
          ) : (
            <span>{timeAgo(escrow.createdAt)}</span>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
