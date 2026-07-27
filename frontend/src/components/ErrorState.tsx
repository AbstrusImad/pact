import { AlertCircle, RefreshCw, ExternalLink } from 'lucide-react';
import { EXPLORER } from '@/lib/contract';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="glass-panel p-8 text-center border border-bio-rose/20">
      <div className="w-12 h-12 rounded-xl bg-bio-rose/10 border border-bio-rose/20 flex items-center justify-center mx-auto mb-4">
        <AlertCircle className="w-5 h-5 text-bio-rose" />
      </div>
      <h3 className="font-display text-base font-semibold text-text-primary mb-2">
        Connection Error
      </h3>
      <p className="text-sm text-text-secondary max-w-md mx-auto mb-6">
        {message}
      </p>
      <div className="flex items-center justify-center gap-3">
        {onRetry && (
          <button
            onClick={onRetry}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-glass-border hover:border-bio-teal/30 text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Retry
          </button>
        )}
        <a
          href={EXPLORER}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-glass-border hover:border-bio-teal/30 text-sm text-text-secondary hover:text-text-primary transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          Explorer
        </a>
      </div>
    </div>
  );
}
