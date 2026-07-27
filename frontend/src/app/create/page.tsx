'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import CreateForm from '@/components/CreateForm';
import { useWallet } from '@/hooks/useWallet';
import { useToast } from '@/components/Toast';

export default function CreatePage() {
  const wallet = useWallet();
  const { addToast } = useToast();
  const [created, setCreated] = useState<{ title: string; id: string } | null>(null);

  const handleSubmit = async (data: { title: string; description: string; spec: string; amount: string; category: string; deadline: string }) => {
    const mockId = `esc-${String(Math.floor(Math.random() * 900) + 100)}`;
    addToast('loading', 'Simulating transaction submission...');

    await new Promise((r) => setTimeout(r, 1500));
    addToast('success', 'Escrow created in demo mode', undefined, false);
    setCreated({ title: data.title, id: mockId });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to market
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="font-display text-3xl font-bold tracking-tight text-text-primary mb-2">
          Create an Escrow
        </h1>
        <p className="text-text-secondary mb-8">
          Define the work, fund the escrow, and let consensus settle the result.
        </p>

        <AnimatePresence mode="wait">
          {created ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-panel p-8 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-bio-teal/10 border border-bio-teal/20 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-bio-teal" />
              </div>
              <h2 className="font-display text-xl font-bold text-text-primary mb-2">
                Escrow Created
              </h2>
              <p className="text-sm text-text-secondary mb-1">
                &quot;{created.title}&quot; is now live on the market.
              </p>
              <p className="text-xs font-mono text-text-tertiary mb-6">
                ID: {created.id} (demo)
              </p>
              <div className="flex items-center justify-center gap-3">
                <Link
                  href="/"
                  className="px-5 py-2.5 rounded-full bg-gradient-to-r from-bio-teal to-bio-violet text-white text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  View Market
                </Link>
                <button
                  onClick={() => setCreated(null)}
                  className="px-5 py-2.5 rounded-full border border-glass-border text-text-secondary text-sm hover:border-white/20 transition-colors"
                >
                  Create Another
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <CreateForm onSubmit={handleSubmit} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
