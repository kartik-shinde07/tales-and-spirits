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
            {/* Left icon + divider */}
            <div className="flex items-center justify-between w-[4%]">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="text-xl my-2 lg:text-3xl hover:text-[#F5EDDA] cursor-pointer" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 11V8L15 12L10 16V13H1V11H10ZM2.4578 15H4.58152C5.76829 17.9318 8.64262 20 12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C8.64262 4 5.76829 6.06817 4.58152 9H2.4578C3.73207 4.94289 7.52236 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C7.52236 22 3.73207 19.0571 2.4578 15Z" />
              </svg>
              <div className="w-px h-6 bg-[#7AD4D4]"></div>
            </div>

            {/* Left nav links */}
            <div className="flex items-center justify-between gap-2 md:gap-4">
              <nav className="hidden md:flex gap-6 lg:gap-10 text-sm md:text-lg uppercase font-semibold">
                <Link className={`hidden md:flex hover:text-[#F5EDDA] nav-link transition-colors ${isActive('/') ? 'text-[#F5EDDA]' : 'text-white'}`} href="/" style={{ letterSpacing: '0.15em' }}>Home</Link>
                <Link className={`hidden md:flex hover:text-[#F5EDDA] nav-link transition-colors ${isActive('/menu') ? 'text-[#F5EDDA]' : 'text-white'}`} href="/menu">Menu</Link>
                <Link className={`hidden md:flex hover:text-[#F5EDDA] nav-link transition-colors ${isActive('/brew-stations') ? 'text-[#F5EDDA]' : 'text-white'}`} href="/brew-stations">Brew Stations</Link>
              </nav>
            </div>

            {/* Center Logo */}
            <div className="w-[190px] mx-4">
              <Link className="absolute left-1/2 transform -translate-x-1/2 -top-[44px] w-[190px] flex items-center justify-center z-10" href="/">
                <Image src="/images/logo/tns_logo.png" alt="Tales & Spirits" width={190} height={190} priority={true} className="w-[190px] h-auto object-contain overflow-visible" />
              </Link>
            </div>

            {/* Right nav links */}
            <nav className="hidden md:flex gap-6 lg:gap-10 text-sm md:text-lg uppercase font-semibold">
              <Link className={`hidden md:flex hover:text-[#F5EDDA] nav-link transition-colors ${isActive('/about') ? 'text-[#F5EDDA]' : 'text-white'}`} href="/about">About</Link>
              <Link className={`hidden md:flex hover:text-[#F5EDDA] nav-link transition-colors ${isActive('/media') ? 'text-[#F5EDDA]' : 'text-white'}`} href="/media">Media</Link>
              <Link className={`hidden md:flex hover:text-[#F5EDDA] nav-link transition-colors ${isActive('/contact') ? 'text-[#F5EDDA]' : 'text-white'}`} href="/contact">Contact</Link>
            </nav>

            {/* Right icons */}
            <div className="relative flex justify-between gap-8">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" className="text-xl lg:text-2xl hover:text-[#F5EDDA] cursor-pointer" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.97 1.35A1 1 0 0 1 3.73 1h8.54a1 1 0 0 1 .76.35l2.609 3.044A1.5 1.5 0 0 1 16 5.37v.255a2.375 2.375 0 0 1-4.25 1.458A2.37 2.37 0 0 1 9.875 8 2.37 2.37 0 0 1 8 7.083 2.37 2.37 0 0 1 6.125 8a2.37 2.37 0 0 1-1.875-.917A2.375 2.375 0 0 1 0 5.625V5.37a1.5 1.5 0 0 1 .361-.976zm1.78 4.275a1.375 1.375 0 0 0 2.75 0 .5.5 0 0 1 1 0 1.375 1.375 0 0 0 2.75 0 .5.5 0 0 1 1 0 1.375 1.375 0 1 0 2.75 0V5.37a.5.5 0 0 0-.12-.325L12.27 2H3.73L1.12 5.045A.5.5 0 0 0 1 5.37v.255a1.375 1.375 0 0 0 2.75 0 .5.5 0 0 1 1 0M1.5 8.5A.5.5 0 0 1 2 9v6h12V9a.5.5 0 0 1 1 0v6h.5a.5.5 0 0 1 0 1H.5a.5.5 0 0 1 0-1H1V9a.5.5 0 0 1 .5-.5m2 .5a.5.5 0 0 1 .5.5V13h8V9.5a.5.5 0 0 1 1 0V13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a.5.5 0 0 1 .5-.5" />
              </svg>
              <div className="w-px h-6 bg-[#7AD4D4]"></div>
              <Link href="/" className="relative">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="text-white hover:text-[#F5EDDA] text-xl lg:text-2xl" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <span className="absolute -top-2 -right-2 text-xs bg-[#F5EDDA] text-[#3FBFBF] w-4 h-4 flex items-center justify-center rounded-full">0</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Navigation */}
      <div className="relative lg:hidden z-20">
        <nav className="bg-gradient-to-br from-[#3FBFBF] to-[#2EA8A8] text-white px-4 sm:px-6 py-5 flex items-center justify-between relative z-[100]">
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
          <div className="flex items-center space-x-4">
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" className="text-2xl hover:text-[#F5EDDA] cursor-pointer" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
              <path d="M2.97 1.35A1 1 0 0 1 3.73 1h8.54a1 1 0 0 1 .76.35l2.609 3.044A1.5 1.5 0 0 1 16 5.37v.255a2.375 2.375 0 0 1-4.25 1.458A2.37 2.37 0 0 1 9.875 8 2.37 2.37 0 0 1 8 7.083 2.37 2.37 0 0 1 6.125 8a2.37 2.37 0 0 1-1.875-.917A2.375 2.375 0 0 1 0 5.625V5.37a1.5 1.5 0 0 1 .361-.976zm1.78 4.275a1.375 1.375 0 0 0 2.75 0 .5.5 0 0 1 1 0 1.375 1.375 0 0 0 2.75 0 .5.5 0 0 1 1 0 1.375 1.375 0 1 0 2.75 0V5.37a.5.5 0 0 0-.12-.325L12.27 2H3.73L1.12 5.045A.5.5 0 0 0 1 5.37v.255a1.375 1.375 0 0 0 2.75 0 .5.5 0 0 1 1 0M1.5 8.5A.5.5 0 0 1 2 9v6h12V9a.5.5 0 0 1 1 0v6h.5a.5.5 0 0 1 0 1H.5a.5.5 0 0 1 0-1H1V9a.5.5 0 0 1 .5-.5m2 .5a.5.5 0 0 1 .5.5V13h8V9.5a.5.5 0 0 1 1 0V13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a.5.5 0 0 1 .5-.5" />
            </svg>
            <Link className="relative" href="/">
              <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="text-2xl cursor-pointer text-white" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="absolute -top-2 -right-2 bg-[#F5EDDA] text-[#3FBFBF] text-xs rounded-full w-4 h-4 flex items-center justify-center">0</span>
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen &&
        <div className="mobile-menu-open absolute top-full left-0 right-0 bg-gradient-to-br from-[#3FBFBF] to-[#2EA8A8] z-[99] shadow-xl">
            <nav className="flex flex-col py-4">
              {[
            { href: '/', label: 'Home' },
            { href: '/menu', label: 'Menu' },
            { href: '/brew-stations', label: 'Brew Stations' },
            { href: '/about', label: 'About' },
            { href: '/media', label: 'Media' },
            { href: '/contact', label: 'Contact' }]?.
            map((item) =>
            <Link
              key={item?.href}
              href={item?.href}
              className={`hover:text-[#F5EDDA] hover:bg-[#2EA8A8]/50 px-6 py-3 uppercase font-semibold text-sm tracking-wider transition-colors ${isActive(item.href) ? 'text-[#F5EDDA]' : 'text-white'}`}
              onClick={() => setMobileMenuOpen(false)}>
              
                  {item?.label}
                </Link>
            )}
            </nav>
          </div>
        }
      </div>
    </>
  );

}