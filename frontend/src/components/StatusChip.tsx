import { type EscrowStatus } from '@/lib/demo';

const STATUS_CONFIG: Record<EscrowStatus, { label: string; className: string }> = {
  open: { label: 'Open', className: 'status-open' },
  progress: { label: 'In Progress', className: 'status-progress' },
  review: { label: 'Under Review', className: 'status-review' },
  settled: { label: 'Settled', className: 'status-settled' },
  disputed: { label: 'Disputed', className: 'status-disputed' },
  expired: { label: 'Expired', className: 'status-expired' },
};

export default function StatusChip({ status }: { status: EscrowStatus }) {
  const config = STATUS_CONFIG[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${config.className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {config.label}
    </span>
  );
}
