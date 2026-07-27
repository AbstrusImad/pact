'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import EscrowCard from '@/components/EscrowCard';
import Skeleton from '@/components/Skeleton';
import EmptyState from '@/components/EmptyState';
import ErrorState from '@/components/ErrorState';
import { useContractData } from '@/hooks/useContractData';
import type { EscrowStatus } from '@/lib/demo';

const FILTERS: Array<{ value: EscrowStatus | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'open', label: 'Open' },
  { value: 'progress', label: 'In Progress' },
  { value: 'review', label: 'Under Review' },
  { value: 'settled', label: 'Settled' },
  { value: 'disputed', label: 'Disputed' },
  { value: 'expired', label: 'Expired' },
];

export default function HomePage() {
  const {
    filteredEscrows,
    stats,
    loading,
    error,
    refresh,
    filterStatus,
    setFilterStatus,
    searchQuery,
    setSearchQuery,
  } = useContractData();

  return (
    <>
      <Hero stats={stats} />
      <HowItWorks />

      <section id="market" className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
                Escrow Market
              </h2>
              <p className="text-sm text-text-secondary mt-1">
                {stats.total} pacts, {stats.open} open for freelancers
              </p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pacts..."
                  className="w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-xl bg-abyss-800 border border-glass-border text-text-primary placeholder-text-tertiary text-sm focus:border-bio-teal/40 focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-primary"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide" role="tablist" aria-label="Filter by status">
            {FILTERS.map((filter) => (
              <button
                key={filter.value}
                role="tab"
                aria-selected={filterStatus === filter.value}
                onClick={() => setFilterStatus(filter.value)}
                className={`px-3 py-1.5 rounded-full text-xs border whitespace-nowrap transition-colors ${
                  filterStatus === filter.value
                    ? 'border-bio-teal/40 bg-bio-teal/10 text-bio-teal'
                    : 'border-glass-border bg-glass-surface text-text-secondary hover:border-white/20'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {error ? (
            <ErrorState message={error} onRetry={refresh} />
          ) : loading ? (
            <Skeleton count={6} />
          ) : filteredEscrows.length === 0 ? (
            <EmptyState query={searchQuery || undefined} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEscrows.map((escrow, i) => (
                <EscrowCard key={escrow.id} escrow={escrow} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
