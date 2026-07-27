'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, XCircle, Minus, Shield } from 'lucide-react';

interface SettlementRevealProps {
  escrow: {
    title: string;
    amount: string;
    verdict: {
      decision: 'APPROVE' | 'REJECT' | 'PARTIAL';
      score: number;
      note: string;
    };
    clientName: string;
    freelancerName: string;
  };
  onClose: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  radius: number;
  hue: number;
  alpha: number;
}

interface ValidatorNode {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  activated: boolean;
  vote: 'approve' | 'reject' | 'pending';
  pulsePhase: number;
  label: string;
}

const VALIDATOR_COUNT = 5;

export default function SettlementReveal({ escrow, onClose }: SettlementRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const [phase, setPhase] = useState<'gathering' | 'voting' | 'sealing' | 'revealed'>('gathering');
  const [validatorVotes, setValidatorVotes] = useState<Array<'approve' | 'reject' | 'pending'>>(
    Array(VALIDATOR_COUNT).fill('pending'),
  );
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    }
    resize();

    const particles: Particle[] = [];
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const radius = Math.min(canvas.width, canvas.height) * 0.25;

    const nodes: ValidatorNode[] = [];
    for (let i = 0; i < VALIDATOR_COUNT; i++) {
      const angle = (i / VALIDATOR_COUNT) * Math.PI * 2 - Math.PI / 2;
      nodes.push({
        x: cx,
        y: cy,
        targetX: cx + Math.cos(angle) * radius,
        targetY: cy + Math.sin(angle) * radius,
        activated: false,
        vote: 'pending',
        pulsePhase: Math.random() * Math.PI * 2,
        label: `V${i + 1}`,
      });
    }

    let startTime = performance.now();
    let hidden = false;

    function handleVisibility() {
      hidden = document.hidden;
      if (!hidden) requestAnimationFrame(draw);
    }
    document.addEventListener('visibilitychange', handleVisibility);

    function spawnParticle(x: number, y: number, hue: number, speed = 1) {
      const angle = Math.random() * Math.PI * 2;
      const v = (Math.random() * 2 + 1) * speed * dpr;
      particles.push({
        x, y,
        vx: Math.cos(angle) * v,
        vy: Math.sin(angle) * v,
        life: 0,
        maxLife: 40 + Math.random() * 30,
        radius: (Math.random() * 3 + 1) * dpr,
        hue,
        alpha: 0.8,
      });
    }

    function draw() {
      if (!canvas || !ctx || hidden) return;

      const elapsed = (performance.now() - startTime) / 1000;

      ctx.fillStyle = 'rgba(5, 8, 22, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.98;
        p.vy *= 0.98;
        const lifeRatio = p.life / p.maxLife;
        p.alpha = (1 - lifeRatio) * 0.8;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 4);
        glow.addColorStop(0, `hsla(${p.hue}, 80%, 65%, ${p.alpha * 0.4})`);
        glow.addColorStop(1, `hsla(${p.hue}, 80%, 50%, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `hsla(${p.hue}, 90%, 75%, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      const currentPhase = phaseRef.current;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        node.pulsePhase += 0.03;

        if (currentPhase === 'gathering' || currentPhase === 'voting' || currentPhase === 'sealing' || currentPhase === 'revealed') {
          node.x += (node.targetX - node.x) * 0.05;
          node.y += (node.targetY - node.y) * 0.05;
        }

        const pulse = 0.5 + 0.5 * Math.sin(node.pulsePhase);
        const nodeRadius = (node.activated ? 14 : 10) * dpr;
        const hue = node.vote === 'approve' ? 168 : node.vote === 'reject' ? 340 : 200;
        const saturation = node.vote !== 'pending' ? 80 : 40;

        const glow = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, nodeRadius * 4);
        glow.addColorStop(0, `hsla(${hue}, ${saturation}%, 60%, ${pulse * 0.3})`);
        glow.addColorStop(1, `hsla(${hue}, ${saturation}%, 50%, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(node.x, node.y, nodeRadius * 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `hsla(${hue}, ${saturation}%, 60%, ${0.4 + pulse * 0.3})`;
        ctx.lineWidth = 2 * dpr;
        ctx.beginPath();
        ctx.arc(node.x, node.y, nodeRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = `hsla(${hue}, ${saturation}%, 70%, ${0.6 + pulse * 0.4})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, nodeRadius * 0.4, 0, Math.PI * 2);
        ctx.fill();

        if (i > 0 || currentPhase !== 'gathering') {
          ctx.strokeStyle = `hsla(200, 30%, 50%, ${0.1 + pulse * 0.1})`;
          ctx.lineWidth = 1 * dpr;
          ctx.setLineDash([4 * dpr, 4 * dpr]);
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(node.x, node.y);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      if (currentPhase === 'sealing' || currentPhase === 'revealed') {
        const sealProgress = currentPhase === 'revealed' ? 1 : Math.min(1, (elapsed - 3.5) * 2);
        if (sealProgress > 0) {
          for (let ring = 0; ring < 3; ring++) {
            const ringRadius = (30 + ring * 20) * dpr * sealProgress;
            const ringAlpha = (1 - sealProgress * 0.5) * (0.3 - ring * 0.08);
            const hue = escrow.verdict.decision === 'APPROVE' ? 168 : escrow.verdict.decision === 'REJECT' ? 340 : 40;
            ctx.strokeStyle = `hsla(${hue}, 70%, 60%, ${ringAlpha})`;
            ctx.lineWidth = (3 - ring) * dpr;
            ctx.beginPath();
            ctx.arc(cx, cy, ringRadius, 0, Math.PI * 2 * sealProgress);
            ctx.stroke();
          }
        }
      }

      if (particles.length < 50 && (currentPhase === 'gathering' || currentPhase === 'voting')) {
        if (Math.random() < 0.3) {
          spawnParticle(
            cx + (Math.random() - 0.5) * radius * 2,
            cy + (Math.random() - 0.5) * radius * 2,
            Math.random() > 0.5 ? 168 : 258,
            0.5,
          );
        }
      }

      if (currentPhase === 'sealing' && Math.random() < 0.5) {
        const hue = escrow.verdict.decision === 'APPROVE' ? 168 : 340;
        for (let i = 0; i < 3; i++) {
          spawnParticle(cx, cy, hue, 2);
        }
      }

      animRef.current = requestAnimationFrame(draw);
    }

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [escrow.verdict.decision]);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('voting'), 1200);
    const voteInterval = setInterval(() => {
      setValidatorVotes((prev) => {
        const pendingIdx = prev.findIndex((v) => v === 'pending');
        if (pendingIdx === -1) {
          clearInterval(voteInterval);
          return prev;
        }
        const next = [...prev];
        const isApprove = escrow.verdict.decision === 'APPROVE';
        const isPartial = escrow.verdict.decision === 'PARTIAL';
        if (isApprove) {
          next[pendingIdx] = 'approve';
        } else if (isPartial) {
          next[pendingIdx] = pendingIdx < 3 ? 'approve' : 'reject';
        } else {
          next[pendingIdx] = 'reject';
        }
        return next;
      });
    }, 600);

    const t2 = setTimeout(() => setPhase('sealing'), 4500);
    const t3 = setTimeout(() => setPhase('revealed'), 6000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearInterval(voteInterval);
    };
  }, [escrow.verdict.decision]);

  const DecisionIcon = escrow.verdict.decision === 'APPROVE'
    ? CheckCircle
    : escrow.verdict.decision === 'REJECT'
      ? XCircle
      : Minus;

  const decisionColor = escrow.verdict.decision === 'APPROVE'
    ? 'text-bio-teal'
    : escrow.verdict.decision === 'REJECT'
      ? 'text-bio-rose'
      : 'text-bio-amber';

  const decisionGlow = escrow.verdict.decision === 'APPROVE'
    ? 'shadow-[0_0_60px_rgba(0,212,170,0.3)]'
    : escrow.verdict.decision === 'REJECT'
      ? 'shadow-[0_0_60px_rgba(255,110,180,0.3)]'
      : 'shadow-[0_0_60px_rgba(255,181,71,0.3)]';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-abyss-950/95 backdrop-blur-sm flex items-center justify-center"
    >
      <canvas ref={canvasRef} className="absolute inset-0" aria-hidden="true" />

      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-10 p-2 rounded-lg text-text-tertiary hover:text-text-primary transition-colors"
        aria-label="Close settlement reveal"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="relative z-10 text-center max-w-md mx-auto px-4">
        <AnimatePresence mode="wait">
          {phase === 'gathering' && (
            <motion.div key="gathering" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Shield className="w-10 h-10 text-bio-cyan mx-auto mb-4 animate-pulse-slow" />
              <h2 className="font-display text-2xl font-bold text-text-primary mb-2">
                Validators Gathering
              </h2>
              <p className="text-sm text-text-secondary">
                Five independent validators are assembling to evaluate this delivery.
              </p>
            </motion.div>
          )}

          {phase === 'voting' && (
            <motion.div key="voting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <h2 className="font-display text-2xl font-bold text-text-primary mb-4">
                Validators Voting
              </h2>
              <div className="flex items-center justify-center gap-2 mb-3">
                {validatorVotes.map((vote, i) => (
                  <div
                    key={i}
                    className={`w-3 h-3 rounded-full transition-all duration-500 ${
                      vote === 'approve'
                        ? 'bg-bio-teal shadow-[0_0_8px_rgba(0,212,170,0.5)]'
                        : vote === 'reject'
                          ? 'bg-bio-rose shadow-[0_0_8px_rgba(255,110,180,0.5)]'
                          : 'bg-text-tertiary animate-pulse'
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-text-secondary">
                Each validator independently evaluates the delivery against the spec.
              </p>
            </motion.div>
          )}

          {phase === 'sealing' && (
            <motion.div key="sealing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <h2 className="font-display text-2xl font-bold text-text-primary mb-2">
                Sealing Consensus
              </h2>
              <p className="text-sm text-text-secondary">
                Majority agreement reached. Settlement is being sealed on-chain.
              </p>
            </motion.div>
          )}

          {phase === 'revealed' && (
            <motion.div
              key="revealed"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className={`glass-panel p-8 ${decisionGlow}`}
            >
              <div className="mb-4">
                <DecisionIcon className={`w-16 h-16 mx-auto ${decisionColor}`} />
              </div>
              <h2 className={`font-display text-3xl font-bold mb-2 ${decisionColor}`}>
                {escrow.verdict.decision}
              </h2>
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="px-4 py-1.5 rounded-full bg-white/5 border border-glass-border">
                  <span className="font-display text-xl font-bold tabular text-text-primary">{escrow.verdict.score}</span>
                  <span className="text-xs text-text-tertiary">/100</span>
                </div>
                <span className="text-sm text-text-secondary font-mono">{escrow.amount} GEN</span>
              </div>
              <p className="text-sm text-text-secondary italic mb-4">{escrow.verdict.note}</p>
              <div className="flex items-center justify-center gap-6 text-xs text-text-tertiary">
                <span>{escrow.clientName}</span>
                <span className="w-1 h-1 rounded-full bg-text-tertiary" />
                <span>{escrow.freelancerName}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
