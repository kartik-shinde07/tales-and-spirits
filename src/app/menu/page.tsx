'use client';

import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import LocationCard from '@/components/menu/LocationCard';
import { branches } from '@/data/menu';

export default function MenuPage() {
  return (
    <div className="font-barlow bg-[#F5EDDA] max-w-[100vw]">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden">
        {/* Navigation floats above the hero at all times */}
        <div className="absolute top-0 left-0 right-0 z-50">
          <Navigation />
        </div>

        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://tancoffeeindia.com/food.jpg"
            alt="Tales & Spirits Menu"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A17]/70 via-[#1A1A17]/50 to-[#F5EDDA]" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 pt-32 pb-20">
          <p className="text-[#7AD4D4] text-xs md:text-sm font-semibold uppercase tracking-[0.3em] mb-4 font-poppins">
            Tales & Spirits
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-wider uppercase">
            Menu
          </h1>
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="h-[2px] w-12 bg-[#3FBFBF]" />
            <div className="w-2 h-2 rounded-full bg-[#3FBFBF]" />
            <div className="h-[2px] w-12 bg-[#3FBFBF]" />
          </div>
          <p className="text-white/80 text-base md:text-lg max-w-xl mx-auto mt-6 font-poppins leading-relaxed">
            Every location has its own signature experience. Choose yours.
          </p>
        </div>
      </section>

      {/* Location Selection */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-[#3FBFBF] text-xs font-semibold uppercase tracking-[0.25em] mb-3 font-poppins">
            Choose Your Location
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A17] tracking-wide uppercase">
            Our Brew Stations
          </h2>
          <p className="text-[#6B6B63] text-sm md:text-base max-w-lg mx-auto mt-4 font-poppins leading-relaxed">
            Each location crafts its own unique menu — different dishes, different flavours, same passion for excellence.
          </p>
        </div>

        {/* Location Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {branches.map((branch, index) => (
            <LocationCard key={branch.slug} branch={branch} index={index} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}