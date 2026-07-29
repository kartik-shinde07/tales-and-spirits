'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { MenuItem } from '@/data/menu/types';

interface DishCardProps {
  item: MenuItem;
  index: number;
}

const tagStyles: Record<string, { bg: string; text: string; label: string }> = {
  bestseller: { bg: 'bg-[#3FBFBF]/10', text: 'text-[#2EA8A8]', label: 'Best Seller' },
  signature: { bg: 'bg-[#E8A0B4]/15', text: 'text-[#E8A0B4]', label: 'Signature' },
  'chef-special': { bg: 'bg-[#7AD4D4]/15', text: 'text-[#2EA8A8]', label: 'Chef Special' },
};

export default function DishCard({ item, index }: DishCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="bg-[#FAF6EC] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-[#E8E2D4] transition-all duration-500 hover:-translate-y-1">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />

          {/* Veg / Non-Veg indicator */}
          <div className="absolute top-3 left-3">
            <div className={`w-5 h-5 border-2 rounded-sm flex items-center justify-center ${item.isVeg ? 'border-green-600' : 'border-red-600'}`}>
              <div className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
            </div>
          </div>

          {/* Tags */}
          {item.tags && item.tags.length > 0 && (
            <div className="absolute top-3 right-3 flex flex-col gap-1.5">
              {item.tags.map((tag) => {
                const style = tagStyles[tag];
                return (
                  <span
                    key={tag}
                    className={`${style.bg} ${style.text} backdrop-blur-sm text-[0.65rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full`}
                  >
                    {style.label}
                  </span>
                );
              })}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-barlow text-lg font-bold text-[#1A1A17] tracking-wide group-hover:text-[#3FBFBF] transition-colors duration-300">
            {item.name}
          </h3>
          <p className="text-[#6B6B63] text-sm mt-1.5 font-poppins leading-relaxed line-clamp-2">
            {item.description}
          </p>

          {/* Price */}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-[#3FBFBF] font-bold text-lg font-poppins">
              ₹{item.price}
            </span>
            <div className="w-8 h-[2px] bg-[#E8E2D4] group-hover:bg-[#3FBFBF] group-hover:w-12 transition-all duration-500" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
