'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Branch } from '@/data/menu/types';

interface LocationCardProps {
  branch: Branch;
  index: number;
}

export default function LocationCard({ branch, index }: LocationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/menu/${branch.slug}`} className="group block">
        <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={branch.image}
              alt={branch.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A17]/80 via-[#1A1A17]/20 to-transparent" />
          </div>

          {/* Content overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            {/* Glassmorphism card */}
            <div className="backdrop-blur-md bg-[#F5EDDA]/20 rounded-xl p-5 border border-white/15">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[#7AD4D4] text-xs font-semibold uppercase tracking-[0.2em] mb-1">
                    {branch.city}
                  </p>
                  <h3 className="text-white text-xl md:text-2xl font-bold font-barlow tracking-wide">
                    {branch.name}
                  </h3>
                  <p className="text-white/70 text-sm mt-1 font-poppins">
                    {branch.tagline}
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-4 flex items-center text-sm font-semibold text-[#7AD4D4] group-hover:text-white transition-colors duration-300">
                <span className="uppercase tracking-wider">Explore Menu</span>
                <svg
                  className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
