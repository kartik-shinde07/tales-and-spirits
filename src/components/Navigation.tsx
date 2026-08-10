'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href + '/');
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Desktop Navigation */}
      <div className="relative hidden lg:block z-20">
        <div className="pt-6 z-50">
          <div className="bg-gradient-to-br from-[#3FBFBF] to-[#2EA8A8] rounded-full mx-3 text-white py-5 px-12 flex items-center justify-between relative">
            
            {/* Left nav links */}
            <div className="flex-1 flex justify-end items-center pr-4">
              <nav className="hidden md:flex gap-6 lg:gap-10 text-sm md:text-lg uppercase font-semibold">
                <Link className={`hidden md:flex hover:text-[#F5EDDA] nav-link transition-colors ${isActive('/') ? 'text-[#F5EDDA]' : 'text-white'}`} href="/" style={{ letterSpacing: '0.15em' }}>Home</Link>
                <Link className={`hidden md:flex hover:text-[#F5EDDA] nav-link transition-colors ${isActive('/menu') ? 'text-[#F5EDDA]' : 'text-white'}`} href="/menu">Menu</Link>
                <Link className={`hidden md:flex hover:text-[#F5EDDA] nav-link transition-colors ${isActive('/brew-stations') ? 'text-[#F5EDDA]' : 'text-white'}`} href="/brew-stations">Brew Stations</Link>
              </nav>
            </div>

            {/* Center Logo */}
            <div className="w-[190px] mx-4 shrink-0">
              <Link className="absolute left-1/2 transform -translate-x-1/2 -top-[44px] w-[190px] flex items-center justify-center z-10" href="/">
                <Image src="/images/logo/tns_logo.png" alt="Tales & Spirits" width={190} height={190} priority={true} className="w-[190px] h-auto object-contain overflow-visible" />
              </Link>
            </div>

            {/* Right nav links + Reserve a Table CTA */}
            <div className="flex-1 flex justify-start items-center pl-4 gap-6 lg:gap-10">
              <nav className="hidden md:flex gap-6 lg:gap-10 text-sm md:text-lg uppercase font-semibold">
                <Link className={`hidden md:flex hover:text-[#F5EDDA] nav-link transition-colors ${isActive('/about') ? 'text-[#F5EDDA]' : 'text-white'}`} href="/about">About</Link>
                <Link className={`hidden md:flex hover:text-[#F5EDDA] nav-link transition-colors ${isActive('/media') ? 'text-[#F5EDDA]' : 'text-white'}`} href="/media">Media</Link>
                <Link className={`hidden md:flex hover:text-[#F5EDDA] nav-link transition-colors ${isActive('/contact') ? 'text-[#F5EDDA]' : 'text-white'}`} href="/contact">Contact</Link>
              </nav>
              
              <Link
                href="/reserve"
                className={`hidden md:flex px-5 py-2.5 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-md ${
                  isActive('/reserve')
                    ? 'bg-[#F5EDDA] text-[#1E5E5E] ring-2 ring-white/60'
                    : 'bg-[#F5EDDA] text-[#2EA8A8] hover:bg-white hover:text-[#1E5E5E] hover:shadow-lg transform hover:-translate-y-0.5'
                }`}
              >
                Reserve a Table
              </Link>
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="relative lg:hidden z-20">
        <nav className="bg-gradient-to-[#3FBFBF] from-[#3FBFBF] to-[#2EA8A8] text-white px-4 sm:px-6 py-5 flex items-center justify-between relative z-[100]">
          <div className="flex items-center space-x-2">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
              <svg stroke="currentColor" fill="none" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true" className="text-4xl md:text-5xl" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
              </svg>
            </button>
          </div>
          <Link className="absolute left-1/2 transform -translate-x-1/2 z-[100] -top-8 w-[170px] flex items-center justify-center" href="/">
            <Image src="/images/logo/tns_logo.png" alt="Tales & Spirits" width={170} height={170} priority={true} className="w-[170px] h-auto object-contain overflow-visible" />
          </Link>
          <div className="flex items-center">
            <Link
              href="/reserve"
              className="bg-[#F5EDDA] text-[#2EA8A8] hover:bg-white text-xs font-bold uppercase px-3 py-1.5 rounded-full transition-colors shadow-sm"
            >
              Reserve
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="mobile-menu-open absolute top-full left-0 right-0 bg-gradient-to-br from-[#3FBFBF] to-[#2EA8A8] z-[99] shadow-xl">
            <nav className="flex flex-col py-4">
              {[
                { href: '/', label: 'Home' },
                { href: '/menu', label: 'Menu' },
                { href: '/brew-stations', label: 'Brew Stations' },
                { href: '/about', label: 'About' },
                { href: '/media', label: 'Media' },
                { href: '/contact', label: 'Contact' },
                { href: '/reserve', label: 'Reserve a Table' }
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`hover:text-[#F5EDDA] hover:bg-[#2EA8A8]/50 px-6 py-3 uppercase font-semibold text-sm tracking-wider transition-colors ${
                    isActive(item.href) ? 'text-[#F5EDDA] font-bold' : 'text-white'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </>
  );
}