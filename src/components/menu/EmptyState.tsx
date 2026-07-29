'use client';

import React from 'react';
import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  searchTerm?: string;
  onClear?: () => void;
}

export default function EmptyState({ searchTerm, onClear }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="w-20 h-20 rounded-full bg-[#EDE5D0] flex items-center justify-center mb-6">
        <SearchX className="w-10 h-10 text-[#D9D2C1]" />
      </div>

      <h3 className="text-xl font-bold font-barlow text-[#1A1A17] uppercase tracking-wide">
        No dishes found
      </h3>

      {searchTerm && (
        <p className="text-[#6B6B63] text-sm font-poppins mt-2 max-w-sm">
          We couldn&apos;t find anything matching &ldquo;{searchTerm}&rdquo;. Try a different search term.
        </p>
      )}

      {onClear && (
        <button
          onClick={onClear}
          className="mt-6 px-6 py-2.5 bg-[#3FBFBF] text-white rounded-full text-sm font-semibold
                     hover:bg-[#2EA8A8] transition-colors duration-300"
        >
          Clear Search
        </button>
      )}
    </div>
  );
}
