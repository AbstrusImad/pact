export const CONTRACT_ADDRESS = '' as const;
export const DEPLOY_TX = '' as const;
export const EXPLORER = 'https://explorer-bradbury.genlayer.com';
export const IS_DEMO = true;

export interface LeaderDraft {
  decision: string;
  score?: number;
  note?: string;
}

const STATUS_NAME: Record<string, string> = {
  '1': 'PENDING',
  '2': 'PROPOSING',
  '3': 'COMMITTING',
  '4': 'REVEALING',
  '5': 'ACCEPTED',
  '6': 'UNDETERMINED',
  '7': 'FINALIZED',
  '8': 'CANCELED',
  '12': 'VALIDATORS_TIMEOUT',
  '13': 'LEADER_TIMEOUT',
};

export const statusName = (s: unknown) => STATUS_NAME[String(s)] ?? String(s).toUpperCase();

const TERMINAL = new Set(['ACCEPTED', 'FINALIZED', 'UNDETERMINED', 'CANCELED']);

export function isTerminal(status: string): boolean {
  return TERMINAL.has(status);
}

export async function withRpcRetry<T>(
  fn: () => Promise<T>,
  tries = 4,
): Promise<T> {
  let last: unknown;
  for (let i = 0; i < tries; i++) {
    try {
      return await fn();
    } catch (e) {
      last = e;
      if (!/rate limit|429|timeout|network|fetch/i.test(String(e))) throw e;
      await new Promise((r) => setTimeout(r, 2500 * 2 ** i));
    }
  }
  throw last;
}

export function friendlyError(raw: string): string {
  if (/LackOfFundForMaxFee/i.test(raw)) {
    return 'Your wallet is below the fee reserve for AI transactions (mostly refunded). Top up at testnet-faucet.genlayer.foundation';
  }
  if (/user rejected|denied/i.test(raw)) {
    return 'You cancelled the signature';
  }
  if (/network|fetch|unreachable/i.test(raw)) {
    return 'Network error. Check your connection';
  }
  if (/timeout/i.test(raw)) {
    return 'The network is congested. Your transaction is still being processed';
  }
  return raw;
}
