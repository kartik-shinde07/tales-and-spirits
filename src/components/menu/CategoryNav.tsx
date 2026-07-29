'use client';

import React, { useRef, useEffect } from 'react';
import type { Category } from '@/data/menu/types';

interface CategoryNavProps {
  categories: Category[];
  activeCategory: string;
  onCategoryClick: (slug: string) => void;
}

export default function CategoryNav({ categories, activeCategory, onCategoryClick }: CategoryNavProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);

  // Auto-scroll active tab into view on mobile
  useEffect(() => {
    if (activeRef.current && scrollRef.current) {
      const container = scrollRef.current;
      const button = activeRef.current;
      const scrollLeft = button.offsetLeft - container.offsetWidth / 2 + button.offsetWidth / 2;
      container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
    }
  }, [activeCategory]);

  const allCategories: Category[] = [{ slug: 'all', name: 'All' }, ...categories];

  return (
    <div className="sticky top-0 z-30 bg-[#F5EDDA]/95 backdrop-blur-sm border-b border-[#D9D2C1]">
      <div className="max-w-6xl mx-auto">
        <div
          ref={scrollRef}
          className="flex gap-1 overflow-x-auto px-4 py-3 category-scroll"
        >
          {allCategories.map((cat) => {
            const isActive = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                ref={isActive ? activeRef : null}
                onClick={() => onCategoryClick(cat.slug)}
                className={`
                  whitespace-nowrap px-5 py-2 rounded-full text-sm font-semibold
                  transition-all duration-300 shrink-0 font-poppins
                  ${isActive
                    ? 'bg-[#3FBFBF] text-white shadow-md shadow-[#3FBFBF]/20'
                    : 'text-[#6B6B63] hover:text-[#3FBFBF] hover:bg-[#EDE5D0]'
                  }
                `}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
