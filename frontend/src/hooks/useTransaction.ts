'use client';

import { useState, useCallback } from 'react';
import { friendlyError } from '@/lib/contract';

export type TxPhase = 'idle' | 'wallet' | 'submitted' | 'consensus' | 'confirmed' | 'error';

export interface TransactionState {
  phase: TxPhase;
  txHash: string | null;
  liveStatus: string;
  errorMessage: string | null;
  submit: (action: () => Promise<string>) => Promise<void>;
  reset: () => void;
}

export function useTransaction(): TransactionState {
  const [phase, setPhase] = useState<TxPhase>('idle');
  const [txHash, setTxHash] = useState<string | null>(null);
  const [liveStatus, setLiveStatus] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const submit = useCallback(async (action: () => Promise<string>) => {
    try {
      setPhase('wallet');
      setErrorMessage(null);
      setTxHash(null);

      const hash = await action();
      setTxHash(hash);
      setPhase('submitted');

      setPhase('consensus');
      setLiveStatus('PROPOSING');

      await new Promise((r) => setTimeout(r, 2000));
      setPhase('confirmed');
      setLiveStatus('ACCEPTED');
    } catch (err) {
      const msg = friendlyError(String(err));
      setErrorMessage(msg);
      setPhase('error');
    }
  }, []);

  const reset = useCallback(() => {
    setPhase('idle');
    setTxHash(null);
    setLiveStatus('');
    setErrorMessage(null);
  }, []);

  return { phase, txHash, liveStatus, errorMessage, submit, reset };
}
