const ATTO = 10n ** 18n;

export function toAtto(s: string): bigint {
  const m = s.trim().match(/^(\d+)(?:\.(\d{0,18}))?$/);
  if (!m) return 0n;
  return BigInt(m[1]) * ATTO + BigInt((m[2] ?? '').padEnd(18, '0') || '0');
}

export function fromAtto(v: string | bigint, maxFrac = 2): string {
  const n = typeof v === 'bigint' ? v : BigInt(v || '0');
  const whole = n / ATTO;
  const frac = (n % ATTO).toString().padStart(18, '0').slice(0, maxFrac).replace(/0+$/, '');
  return frac ? `${whole}.${frac}` : whole.toString();
}

export function shortAddr(a: string): string {
  if (!a || a.length < 10) return a;
  return `${a.slice(0, 6)}...${a.slice(-4)}`;
}

export function formatGEN(amount: string | bigint): string {
  const val = typeof amount === 'string' ? amount : fromAtto(amount);
  return `${val} GEN`;
}

export function timeAgo(dateStr: string): string {
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  const diff = now - then;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return 'just now';
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDateTime(dateStr: string): string {
  return new Date(dateStr).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function daysUntil(dateStr: string): number {
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  return Math.ceil((then - now) / (1000 * 60 * 60 * 24));
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}
