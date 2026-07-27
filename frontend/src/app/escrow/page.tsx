'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Copy, ExternalLink, Clock, User, CheckCircle, XCircle, AlertTriangle, Minus, Sparkles } from 'lucide-react';
import StatusChip from '@/components/StatusChip';
import ConsensusStage from '@/components/ConsensusStage';
import SettlementReveal from '@/components/SettlementReveal';
import { getDemoEscrow, type EscrowRecord } from '@/lib/demo';
import { formatGEN, formatDateTime, formatDate, shortAddr, copyToClipboard, daysUntil } from '@/lib/format';

export default function EscrowDetailPage() {
  return (
    <Suspense fallback={
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="glass-panel p-8 animate-pulse">
          <div className="h-8 w-48 rounded bg-white/5 mb-4" />
          <div className="h-4 w-full rounded bg-white/5 mb-2" />
          <div className="h-4 w-3/4 rounded bg-white/5" />
        </div>
      </div>
    }>
      <EscrowDetailContent />
    </Suspense>
  );
}

function EscrowDetailContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get('id');
  const [copied, setCopied] = useState<string | null>(null);
  const [escrow, setEscrow] = useState<EscrowRecord | null>(null);
  const [showSettlement, setShowSettlement] = useState(false);

  useEffect(() => {
    if (id) {
      const found = getDemoEscrow(id);
      setEscrow(found ?? null);
    }
  }, [id]);

  const handleCopy = async (text: string, label: string) => {
    await copyToClipboard(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 1500);
  };

  if (!id) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h2 className="font-display text-2xl font-bold text-text-primary mb-4">No Escrow Selected</h2>
        <p className="text-text-secondary mb-6">Select an escrow from the market to view its details.</p>
        <a href="/" className="text-bio-teal hover:underline text-sm">Back to market</a>
      </div>
    );
  }

  if (!escrow) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h2 className="font-display text-2xl font-bold text-text-primary mb-4">Escrow Not Found</h2>
        <p className="text-text-secondary mb-6">The escrow &quot;{id}&quot; does not exist in the demo dataset.</p>
        <a href="/" className="text-bio-teal hover:underline text-sm">Back to market</a>
      </div>
    );
  }

  const remaining = daysUntil(escrow.deadline);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <StatusChip status={escrow.status} />
              <span className="text-xs font-mono text-text-tertiary">{escrow.id}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
              {escrow.title}
            </h1>
          </div>
          <div className="text-right">
            <p className="font-display text-2xl font-bold text-bio-teal tabular">{formatGEN(escrow.amount)}</p>
            <p className="text-xs text-text-tertiary">escrowed</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-panel p-6">
              <h3 className="font-display text-sm font-semibold text-text-primary mb-3">Description</h3>
              <p className="text-base text-text-secondary leading-relaxed">{escrow.description}</p>
            </div>

            <div className="glass-panel p-6">
              <h3 className="font-display text-sm font-semibold text-text-primary mb-3">Deliverable Spec</h3>
              <p className="text-base text-text-secondary leading-relaxed">{escrow.spec}</p>
            </div>

            {escrow.deliverable && (
              <div className="glass-panel p-6 border border-bio-cyan/20">
                <h3 className="font-display text-sm font-semibold text-text-primary mb-3">Delivery</h3>
                <p className="text-base text-text-secondary leading-relaxed">{escrow.deliverable}</p>
              </div>
            )}

            {escrow.verdict && (
              <div className={`glass-panel p-6 border ${
                escrow.verdict.decision === 'APPROVE' ? 'border-bio-teal/20' :
                escrow.verdict.decision === 'REJECT' ? 'border-bio-rose/20' :
                'border-bio-amber/20'
              }`}>
                <h3 className="font-display text-sm font-semibold text-text-primary mb-3">Verdict</h3>
                <div className="flex items-center gap-4 mb-3">
                  <div className={`flex items-center gap-2 text-lg font-display font-bold ${
                    escrow.verdict.decision === 'APPROVE' ? 'text-bio-teal' :
                    escrow.verdict.decision === 'REJECT' ? 'text-bio-rose' :
                    'text-bio-amber'
                  }`}>
                    {escrow.verdict.decision === 'APPROVE' ? <CheckCircle className="w-5 h-5" /> :
                     escrow.verdict.decision === 'REJECT' ? <XCircle className="w-5 h-5" /> :
                     <Minus className="w-5 h-5" />}
                    {escrow.verdict.decision}
                  </div>
                  <div className="px-3 py-1 rounded-full bg-white/5">
                    <span className="text-sm font-mono tabular text-text-primary">{escrow.verdict.score}</span>
                    <span className="text-xs text-text-tertiary">/100</span>
                  </div>
                </div>
                <p className="text-sm text-text-secondary italic">{escrow.verdict.note}</p>
                <button
                  onClick={() => setShowSettlement(true)}
                  className="mt-4 flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-glass-border text-sm text-text-secondary hover:border-bio-teal/30 hover:text-bio-teal transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  View Settlement Animation
                </button>
              </div>
            )}

            <div className="glass-panel p-6">
              <h3 className="font-display text-sm font-semibold text-text-primary mb-4">Timeline</h3>
              <div className="space-y-0">
                {escrow.chronicle.map((entry, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-3 h-3 rounded-full border-2 flex-shrink-0 ${
                        i === escrow.chronicle.length - 1 ? 'border-bio-teal bg-bio-teal/30' : 'border-glass-border bg-abyss-800'
                      }`} />
                      {i < escrow.chronicle.length - 1 && (
                        <div className="w-px h-full bg-glass-border my-1" />
                      )}
                    </div>
                    <div className="pb-6">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs font-mono text-bio-teal">{entry.action}</span>
                        <span className="text-xs text-text-tertiary">{formatDateTime(entry.timestamp)}</span>
                      </div>
                      <p className="text-sm text-text-secondary">{entry.detail}</p>
                      <p className="text-xs font-mono text-text-tertiary mt-0.5">{entry.actor}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <ConsensusStage
              status={escrow.status === 'settled' ? 'ACCEPTED' : escrow.status === 'review' ? 'COMMITTING' : escrow.status === 'disputed' ? 'ACCEPTED' : escrow.status === 'progress' ? 'PROPOSING' : 'PENDING'}
              verdict={escrow.verdict ? { decision: escrow.verdict.decision, score: escrow.verdict.score, note: escrow.verdict.note } : null}
            />

            <div className="glass-panel p-5 space-y-4">
              <h3 className="font-display text-sm font-semibold text-text-primary">Parties</h3>

              <div>
                <p className="text-xs text-text-tertiary mb-1">Client</p>
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-bio-teal" />
                  <span className="text-sm text-text-primary">{escrow.clientName}</span>
                </div>
                <button
                  onClick={() => handleCopy(escrow.client, 'client')}
                  className="flex items-center gap-1 mt-1 text-xs font-mono text-text-tertiary hover:text-bio-teal transition-colors"
                >
                  <Copy className="w-3 h-3" />
                  {copied === 'client' ? 'Copied' : shortAddr(escrow.client)}
                </button>
              </div>

              {escrow.freelancer && (
                <div>
                  <p className="text-xs text-text-tertiary mb-1">Freelancer</p>
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-bio-violet" />
                    <span className="text-sm text-text-primary">{escrow.freelancerName}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(escrow.freelancer, 'freelancer')}
                    className="flex items-center gap-1 mt-1 text-xs font-mono text-text-tertiary hover:text-bio-violet transition-colors"
                  >
                    <Copy className="w-3 h-3" />
                    {copied === 'freelancer' ? 'Copied' : shortAddr(escrow.freelancer)}
                  </button>
                </div>
              )}
            </div>

            <div className="glass-panel p-5 space-y-3">
              <h3 className="font-display text-sm font-semibold text-text-primary">Details</h3>

              <div className="flex justify-between text-sm">
                <span className="text-text-tertiary">Category</span>
                <span className="text-text-primary">{escrow.category}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-tertiary">Created</span>
                <span className="text-text-primary">{formatDate(escrow.createdAt)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-tertiary">Deadline</span>
                <span className="text-text-primary">{formatDate(escrow.deadline)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-tertiary">Remaining</span>
                <span className={`flex items-center gap-1 ${remaining <= 3 ? 'text-bio-rose' : 'text-text-primary'}`}>
                  <Clock className="w-3.5 h-3.5" />
                  {remaining > 0 ? `${remaining} days` : remaining === 0 ? 'Today' : 'Past due'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {showSettlement && escrow.verdict && (
          <SettlementReveal
            escrow={{
              title: escrow.title,
              amount: formatGEN(escrow.amount),
              verdict: escrow.verdict,
              clientName: escrow.clientName,
              freelancerName: escrow.freelancerName || 'Unassigned',
            }}
            onClose={() => setShowSettlement(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
