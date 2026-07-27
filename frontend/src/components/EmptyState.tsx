import { Search } from 'lucide-react';

export default function EmptyState({ query }: { query?: string }) {
  return (
    <div className="glass-panel p-12 text-center">
      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-glass-border flex items-center justify-center mx-auto mb-4">
        <Search className="w-6 h-6 text-text-tertiary" />
      </div>
      <h3 className="font-display text-lg font-semibold text-text-primary mb-2">
        {query ? 'No matching escrows' : 'No escrows found'}
      </h3>
      <p className="text-sm text-text-secondary max-w-sm mx-auto">
        {query
          ? `No escrows match "${query}". Try a different search term or filter.`
          : 'The market is empty. Create the first escrow to get started.'}
      </p>
      <a
        href="/create/"
        className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-full bg-gradient-to-r from-bio-teal to-bio-violet text-white text-sm font-medium hover:opacity-90 transition-opacity"
      >
        Create an Escrow
      </a>
    </div>
  );
}
