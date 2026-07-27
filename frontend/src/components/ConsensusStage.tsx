'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Clock, Shield, AlertTriangle, Loader2, ArrowRight } from 'lucide-react';

interface ConsensusStageProps {
  status: string;
  verdict?: {
    decision: string;
    score: number;
    note: string;
  } | null;
}

const STAGES = [
  { key: 'SUBMITTED', label: 'Submitted', icon: ArrowRight },
  { key: 'PROPOSING', label: 'Leader Proposing', icon: Shield },
  { key: 'COMMITTING', label: 'Validators Committing', icon: Clock },
  { key: 'REVEALING', label: 'Votes Revealing', icon: CheckCircle },
  { key: 'ACCEPTED', label: 'Settled', icon: CheckCircle },
];

const STAGE_ORDER = STAGES.map((s) => s.key);

function getStageIndex(status: string): number {
  const idx = STAGE_ORDER.indexOf(status);
  if (idx >= 0) return idx;
  if (status === 'VALIDATORS_TIMEOUT' || status === 'LEADER_TIMEOUT') return 1;
  return 0;
}

export default function ConsensusStage({ status, verdict }: ConsensusStageProps) {
  const currentIdx = getStageIndex(status);

  return (
    <div className="glass-panel p-6">
      <h3 className="font-display text-sm font-semibold text-text-primary mb-4">
        Consensus Lifecycle
      </h3>

      <div className="flex items-center gap-1 mb-6">
        {STAGES.map((stage, i) => {
          const isActive = i === currentIdx;
          const isComplete = i < currentIdx;
          const Icon = stage.icon;

          return (
            <div key={stage.key} className="flex-1 flex items-center">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-500 ${
                    isComplete
                      ? 'bg-bio-teal/20 border-bio-teal/40 text-bio-teal'
                      : isActive
                        ? 'bg-bio-violet/20 border-bio-violet/40 text-bio-violet animate-pulse-slow'
                        : 'bg-white/5 border-white/10 text-text-tertiary'
                  }`}
                >
                  {isComplete ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : isActive && (status === 'VALIDATORS_TIMEOUT' || status === 'LEADER_TIMEOUT') ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Icon className="w-4 h-4" />
                  )}
                </div>
                <span className={`text-[10px] mt-1.5 text-center leading-tight ${isActive ? 'text-bio-violet' : isComplete ? 'text-bio-teal' : 'text-text-tertiary'}`}>
                  {stage.label}
                </span>
              </div>
              {i < STAGES.length - 1 && (
                <div className={`h-px flex-shrink-0 w-4 -mt-4 ${isComplete ? 'bg-bio-teal/40' : 'bg-white/10'}`} />
              )}
            </div>
          );
        })}
      </div>

      {(status === 'VALIDATORS_TIMEOUT' || status === 'LEADER_TIMEOUT') && (
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-bio-amber/10 border border-bio-amber/20 mb-4">
          <Loader2 className="w-4 h-4 text-bio-amber animate-spin" />
          <span className="text-xs text-bio-amber">
            Validators rotating leader. The network retries automatically.
          </span>
        </div>
      )}

      <AnimatePresence>
        {verdict && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-4 border-t border-white/5">
              <p className="text-xs text-text-tertiary mb-2">Leader Draft (preview)</p>
              <div className="flex items-center gap-3 mb-2">
                <span className={`text-sm font-medium ${
                  verdict.decision === 'APPROVE' ? 'text-bio-teal' :
                  verdict.decision === 'REJECT' ? 'text-bio-rose' :
                  'text-bio-amber'
                }`}>
                  {verdict.decision}
                </span>
                {verdict.score !== undefined && (
                  <span className="text-xs font-mono text-text-secondary">
                    Score: {verdict.score}/100
                  </span>
                )}
              </div>
              {verdict.note && (
                <p className="text-sm text-text-secondary italic">{verdict.note}</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
