'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { getDemoEscrows, getDemoStats, type EscrowRecord, type EscrowStatus } from '@/lib/demo';

export interface ContractData {
  escrows: EscrowRecord[];
  stats: ReturnType<typeof getDemoStats>;
  loading: boolean;
  error: string | null;
  refresh: () => void;
  filterStatus: EscrowStatus | 'all';
  setFilterStatus: (s: EscrowStatus | 'all') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  filteredEscrows: EscrowRecord[];
}

export function useContractData(): ContractData {
  const [escrows, setEscrows] = useState<EscrowRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<EscrowStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const aliveRef = useRef(true);
  const txInFlightRef = useRef(false);

  const fetchData = useCallback(async () => {
    if (txInFlightRef.current) return;
    try {
      setLoading(true);
      setError(null);
      await new Promise((r) => setTimeout(r, 400));
      if (!aliveRef.current) return;
      setEscrows(getDemoEscrows());
    } catch (e) {
      if (!aliveRef.current) return;
      setError('Could not reach the contract. Data is served from demo mode.');
    } finally {
      if (aliveRef.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    aliveRef.current = true;
    fetchData();
    const interval = setInterval(fetchData, 90000);
    return () => {
      aliveRef.current = false;
      clearInterval(interval);
    };
  }, [fetchData]);

  const stats = getDemoStats();

  const filteredEscrows = escrows.filter((e) => {
    if (filterStatus !== 'all' && e.status !== filterStatus) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        e.title.toLowerCase().includes(q) ||
        e.clientName.toLowerCase().includes(q) ||
        e.freelancerName.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.id.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return {
    escrows,
    stats,
    loading,
    error,
    refresh: fetchData,
    filterStatus,
    setFilterStatus,
    searchQuery,
    setSearchQuery,
    filteredEscrows,
  };
}
