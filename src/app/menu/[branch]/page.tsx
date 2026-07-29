'use client';

import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CategoryNav from '@/components/menu/CategoryNav';
import MenuSection from '@/components/menu/MenuSection';
import MenuSearch from '@/components/menu/MenuSearch';
import EmptyState from '@/components/menu/EmptyState';
import { getBranchBySlug, getMenuByBranch } from '@/data/menu';

export default function BranchMenuPage() {
  const params = useParams();
  const slug = params.branch as string;

  const branch = getBranchBySlug(slug);
  const menu = getMenuByBranch(slug);

  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [isScrollSpyActive, setIsScrollSpyActive] = useState(true);
  const scrollTimerRef = useRef<NodeJS.Timeout | null>(null);

  // ── Not Found ──
  if (!branch || !menu) {
    return (
      <div className="font-barlow bg-[#F5EDDA] max-w-[100vw]">
        <Navigation />
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
          <h1 className="text-6xl font-extrabold text-[#3FBFBF] mb-4">404</h1>
          <p className="text-[#6B6B63] text-lg font-poppins mb-8">
            This location doesn&apos;t exist yet.
          </p>
          <Link
            href="/menu"
            className="bg-[#3FBFBF] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#2EA8A8] transition-colors"
          >
            View All Locations
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  // ── Filtering Logic ──
  const filteredItems = useMemo(() => {
    let items = menu.items;

    // Search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(term) ||
          item.description.toLowerCase().includes(term) ||
          item.category.toLowerCase().includes(term)
      );
    }

    return items;
  }, [menu.items, searchTerm]);

  // Categories with items
  const visibleCategories = useMemo(() => {
    return menu.categories.filter((cat) =>
      filteredItems.some((item) => item.category === cat.slug)
    );
  }, [menu.categories, filteredItems]);

  // ── Scroll Spy ──
  useEffect(() => {
    if (!isScrollSpyActive || searchTerm) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace('category-', '');
            setActiveCategory(id);
          }
        });
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0 }
    );

    const sections = document.querySelectorAll('[id^="category-"]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [isScrollSpyActive, searchTerm, visibleCategories]);

  // ── Category Click Handler ──
  const handleCategoryClick = useCallback((slug: string) => {
    // Disable scroll spy temporarily
    setIsScrollSpyActive(false);
    setActiveCategory(slug);

    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);

    if (slug === 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const section = document.getElementById(`category-${slug}`);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    // Re-enable scroll spy after animation
    scrollTimerRef.current = setTimeout(() => {
      setIsScrollSpyActive(true);
    }, 800);
  }, []);

  // Reset active category when search changes
  useEffect(() => {
    if (searchTerm) {
      setActiveCategory('all');
    }
  }, [searchTerm]);

  const hasResults = filteredItems.length > 0;

  return (
    <div className="font-barlow bg-[#F5EDDA] max-w-[100vw]">
      {/* Branch Hero */}
      <section className="relative min-h-[35vh] md:min-h-[40vh] flex items-center justify-center overflow-hidden">
        {/* Navigation floats above the hero at all times */}
        <div className="absolute top-0 left-0 right-0 z-50">
          <Navigation />
        </div>

        <div className="absolute inset-0">
          <img
            src={branch.image}
            alt={branch.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A17]/70 via-[#1A1A17]/50 to-[#F5EDDA]" />
        </div>

        <div className="relative z-10 text-center px-4 pt-32 pb-16">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-[#7AD4D4] text-sm font-semibold uppercase tracking-wider mb-6 hover:text-white transition-colors font-poppins"
          >
            <ArrowLeft className="w-4 h-4" />
            All Locations
          </Link>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-wider uppercase">
            {branch.name}
          </h1>
          <p className="text-white/70 text-sm md:text-base max-w-lg mx-auto mt-4 font-poppins leading-relaxed">
            {branch.description}
          </p>
        </div>
      </section>

      {/* Search Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <MenuSearch value={searchTerm} onChange={setSearchTerm} />
      </div>

      {/* Sticky Category Nav */}
      {hasResults && !searchTerm && (
        <CategoryNav
          categories={menu.categories}
          activeCategory={activeCategory}
          onCategoryClick={handleCategoryClick}
        />
      )}

      {/* Menu Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        {hasResults ? (
          <div className="space-y-16 md:space-y-20">
            {visibleCategories.map((category) => {
              const categoryItems = filteredItems.filter(
                (item) => item.category === category.slug
              );
              return (
                <MenuSection
                  key={category.slug}
                  id={category.slug}
                  title={category.name}
                  items={categoryItems}
                />
              );
            })}
          </div>
        ) : (
          <EmptyState searchTerm={searchTerm} onClear={() => setSearchTerm('')} />
        )}
      </div>

      <Footer />
    </div>
  );
}
