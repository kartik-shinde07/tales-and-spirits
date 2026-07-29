'use client';

import React from 'react';
import DishCard from './DishCard';
import type { MenuItem } from '@/data/menu/types';

interface MenuSectionProps {
  id: string;
  title: string;
  items: MenuItem[];
}

export default function MenuSection({ id, title, items }: MenuSectionProps) {
  if (items.length === 0) return null;

  return (
    <section id={`category-${id}`} className="scroll-mt-20">
      {/* Section Header */}
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold font-barlow text-[#1A1A17] uppercase tracking-wider">
          {title}
        </h2>
        <div className="mt-2 flex items-center gap-3">
          <div className="h-[2px] w-10 bg-[#3FBFBF] rounded-full" />
          <div className="h-[2px] w-4 bg-[#7AD4D4] rounded-full" />
          <div className="h-[2px] w-2 bg-[#B8E8E8] rounded-full" />
        </div>
      </div>

      {/* Dish Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {items.map((item, index) => (
          <DishCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
