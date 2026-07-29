'use client';

import React from 'react';
import { Search, X } from 'lucide-react';

interface MenuSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export default function MenuSearch({ value, onChange }: MenuSearchProps) {
  return (
    <div className="relative max-w-xl mx-auto">
      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
        <Search className="w-5 h-5 text-[#6B6B63]" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search dishes, categories..."
        className="w-full pl-12 pr-12 py-3.5 bg-[#FAF6EC] border border-[#D9D2C1] rounded-xl
                   text-[#1A1A17] placeholder-[#6B6B63] text-sm font-poppins
                   focus:outline-none focus:ring-2 focus:ring-[#3FBFBF] focus:border-transparent
                   transition-all duration-300"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute inset-y-0 right-0 flex items-center pr-4 text-[#6B6B63] hover:text-[#3FBFBF] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
