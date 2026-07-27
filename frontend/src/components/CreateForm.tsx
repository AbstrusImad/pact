'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, AlertTriangle, Info } from 'lucide-react';
import { useWallet } from '@/hooks/useWallet';

interface CreateFormProps {
  onSubmit: (data: { title: string; description: string; spec: string; amount: string; category: string; deadline: string }) => void;
}

const CATEGORIES = ['Design', 'Development', 'Writing', 'Video', 'Audio', 'Photography', 'Translation', 'Engineering', 'Security', 'QA', 'Other'];

export default function CreateForm({ onSubmit }: CreateFormProps) {
  const wallet = useWallet();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [spec, setSpec] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [deadline, setDeadline] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const isValid = title.length >= 3 && description.length >= 20 && spec.length >= 20 && amount.length > 0 && category && deadline && confirmed;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    onSubmit({ title, description, spec, amount, category, deadline });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-bio-amber/10 border border-bio-amber/20 mb-6">
        <Info className="w-4 h-4 text-bio-amber flex-shrink-0" />
        <span className="text-xs text-bio-amber">
          Demo mode: no real transaction will be sent. The form shows the creation flow structure.
        </span>
      </div>

      <div>
        <label htmlFor="escrow-title" className="block text-xs font-mono text-text-tertiary uppercase tracking-wider mb-2">Title</label>
        <input
          id="escrow-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Landing Page Redesign"
          maxLength={80}
          className="w-full px-4 py-3 rounded-xl bg-abyss-800 border border-glass-border text-text-primary placeholder-text-tertiary text-sm focus:border-bio-teal/40 focus:outline-none transition-colors"
        />
        <div className="flex justify-between mt-1">
          <span />
          <span className="text-xs text-text-tertiary">{title.length}/80</span>
        </div>
      </div>

      <div>
        <label htmlFor="escrow-description" className="block text-xs font-mono text-text-tertiary uppercase tracking-wider mb-2">Description</label>
        <textarea
          id="escrow-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the work to be done..."
          rows={3}
          maxLength={500}
          className="w-full px-4 py-3 rounded-xl bg-abyss-800 border border-glass-border text-text-primary placeholder-text-tertiary text-sm focus:border-bio-teal/40 focus:outline-none transition-colors resize-none"
        />
        <div className="flex justify-between mt-1">
          <span className="text-xs text-text-tertiary">Min 20 characters</span>
          <span className="text-xs text-text-tertiary">{description.length}/500</span>
        </div>
      </div>

      <div>
        <label htmlFor="escrow-spec" className="block text-xs font-mono text-text-tertiary uppercase tracking-wider mb-2">Deliverable Spec</label>
        <textarea
          id="escrow-spec"
          value={spec}
          onChange={(e) => setSpec(e.target.value)}
          placeholder="List exact deliverables, formats, and acceptance criteria. This is what the AI arbitrator evaluates against."
          rows={4}
          maxLength={800}
          className="w-full px-4 py-3 rounded-xl bg-abyss-800 border border-glass-border text-text-primary placeholder-text-tertiary text-sm focus:border-bio-teal/40 focus:outline-none transition-colors resize-none"
        />
        <div className="flex justify-between mt-1">
          <span className="text-xs text-text-tertiary">Min 20 characters. Be specific.</span>
          <span className="text-xs text-text-tertiary">{spec.length}/800</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="escrow-amount" className="block text-xs font-mono text-text-tertiary uppercase tracking-wider mb-2">Amount (GEN)</label>
          <input
            id="escrow-amount"
            type="text"
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ''))}
            placeholder="0.0"
            className="w-full px-4 py-3 rounded-xl bg-abyss-800 border border-glass-border text-text-primary placeholder-text-tertiary text-sm font-mono focus:border-bio-teal/40 focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label htmlFor="escrow-deadline" className="block text-xs font-mono text-text-tertiary uppercase tracking-wider mb-2">Deadline</label>
          <input
            id="escrow-deadline"
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-abyss-800 border border-glass-border text-text-primary text-sm focus:border-bio-teal/40 focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-mono text-text-tertiary uppercase tracking-wider mb-2">Category</label>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat === category ? '' : cat)}
              className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${
                category === cat
                  ? 'border-bio-teal/40 bg-bio-teal/10 text-bio-teal'
                  : 'border-glass-border bg-glass-surface text-text-secondary hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {!wallet.isConnected && (
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-bio-rose/10 border border-bio-rose/20">
          <AlertTriangle className="w-4 h-4 text-bio-rose flex-shrink-0" />
          <span className="text-xs text-bio-rose">Connect your wallet to create an escrow.</span>
        </div>
      )}

      <div className="glass-panel p-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-glass-border bg-abyss-800 accent-bio-teal"
          />
          <span className="text-xs text-text-secondary leading-relaxed">
            This submits a transaction on Bradbury Testnet. Network fees apply. The escrowed amount will be held by the Intelligent Contract until settlement or expiry.
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={!isValid || !wallet.isConnected}
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-bio-teal to-bio-violet text-white font-medium text-sm tracking-wide disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
      >
        <Send className="w-4 h-4" />
        Create Escrow
      </button>
    </form>
  );
}
