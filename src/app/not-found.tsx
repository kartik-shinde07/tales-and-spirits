import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function NotFound() {
  return (
    <div className="font-barlow min-h-screen bg-[#F5EDDA] flex flex-col items-center justify-center text-center px-4">
      {/* Logo */}
      <div className="mb-8">
        <Image
          src="/images/logo/tns_logo.png"
          alt="Tales & Spirits"
          width={143}
          height={143}
          className="w-[143px] h-auto mx-auto object-contain" />
      </div>

      {/* 404 Text */}
      <h1 className="text-8xl md:text-9xl font-extrabold text-[#3FBFBF] leading-none mb-4">404</h1>
      <div className="h-1 w-24 bg-[#3FBFBF] mx-auto mb-6 rounded-full"></div>
      <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A17] mb-4 uppercase tracking-wide">
        Page Not Found
      </h2>
      <p className="text-[#6B6B63] text-base md:text-lg max-w-md mb-8">
        Oops! Looks like this page went on a coffee break and never came back. Let&apos;s get you back to something warm.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/">
          <button className="bg-gradient-to-br from-[#3FBFBF] to-[#2EA8A8] text-[#F5EDDA] px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity text-sm uppercase tracking-wider">
            Back to Home
          </button>
        </Link>
        <Link href="/menu">
          <button className="border-2 border-[#3FBFBF] text-[#3FBFBF] px-8 py-3 rounded-full font-semibold hover:bg-[#3FBFBF] hover:text-[#F5EDDA] transition-colors text-sm uppercase tracking-wider">
            View Our Menu
          </button>
        </Link>
      </div>

      {/* Decorative coffee cup */}
      <div className="mt-16 text-[#3FBFBF]/20">
        <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 640 512" className="w-32 h-32 mx-auto" xmlns="http://www.w3.org/2000/svg">
          <path d="M192 384h192c53 0 96-43 96-96h32c70.6 0 128-57.4 128-128S582.6 32 512 32H120c-13.3 0-24 10.7-24 24v232c0 53 43 96 96 96zM512 96c35.3 0 64 28.7 64 64s-28.7 64-64 64h-32V96h32zm47.7 384H48.3c-47.6 0-61-64-36-64h583.3c25 0 11.8 64-35.9 64z" />
        </svg>
      </div>

      {/* Footer note */}
      <p className="mt-8 text-xs text-[#6B6B63]">
        &copy; TALES & SPIRITS (Jazz &amp; Blues Hospitality LLP) 2023
      </p>
    </div>);

}