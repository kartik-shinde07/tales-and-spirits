'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const [email, setEmail] = useState('');

  return (
    <footer className="bg-gradient-to-br from-[#3FBFBF] via-[#2EA8A8] to-[#2EA8A8] bg-opacity-10 relative text-white pt-10 pb-5 px-6 md:px-20">
      <div className="absolute inset-0 bg-center bg-no-repeat bg-contain" style={{ backgroundColor: 'rgb(245, 237, 218)', mixBlendMode: 'multiply', opacity: 0.3 }}></div>
      <div className="relative z-10">
        <div className="flex flex-col md:flex-row justify-between gap-10 border-b border-[#F5EDDA] pb-10">
          {/* Logo & Description */}
          <div className="flex md:w-1/4">
            <div className="mb-4">
              <Image src="/images/logo/tns_logo.png" alt="Tales & Spirits" width={119} height={119} className="w-[119px] h-auto mb-4 object-contain" />
              <p className="text-sm text-[#F5EDDA]">
                Welcome to Tales & Spirits, a café lounge that doesn&apos;t just serve drinks—but curates conversations, sparks creativity, and celebrates modern India and its evolving&nbsp;café&nbsp;culture.
              </p>
            </div>
          </div>

          {/* Careers & Links */}
          <div className="flex flex-col items-start md:w-1/3">
            <div>
              <h2 className="text-lg font-bold mb-2 text-[#F5EDDA] uppercase tracking-wide">Careers</h2>
              <div className="h-0.5 w-12 bg-[#F5EDDA] mb-4"></div>
              <p className="text-sm text-[#F5EDDA]">
                contact@talesnspirits.com<br />
                +91 99717 20614
              </p>
              <Link className="text-sm font-bold mt-2 text-[#F5EDDA] hover:text-white block" href="/privacy">Privacy Policy</Link>
              <Link className="text-sm font-bold mb-2 text-[#F5EDDA] hover:text-white" href="/terms-conditions">Terms &amp; Conditions</Link>
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex-1 md:w-1/3">
            <h2 className="text-lg font-bold mb-2 text-[#F5EDDA] uppercase tracking-wide">Newsletters &amp; Event</h2>
            <div className="h-0.5 w-12 bg-[#F5EDDA] mb-4"></div>
            <p className="text-sm text-[#F5EDDA] mb-4">Register your email to not miss any news and offers from us</p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Email address..."
                value={email}
                onChange={(e) => setEmail(e?.target?.value)}
                className="px-3 py-2 text-sm rounded bg-transparent border border-[#F5EDDA] text-[#F5EDDA] placeholder:text-[#F5EDDA] focus:outline-none footer-input"
              />
              <button className="text-[#3FBFBF] bg-[#F5EDDA] hover:bg-[#EDE5D0] px-4 py-2 rounded text-sm transition-colors">
                Send
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-6 text-sm text-[#F5EDDA]">
          <p>Copyright &copy; TALES & SPIRITS (Jazz &amp; Blues Hospitality LLP) 2023 All Rights Reserved.</p>
          <div className="flex items-center gap-4 mt-4 text-sm md:text-xl md:mt-0">
            <span className="text-[#F5EDDA]">Follow Us:</span>
            <a href="https://www.facebook.com/talesnspirits/" target="_blank" rel="noopener noreferrer">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 320 512" className="text-[#F5EDDA] hover:text-white cursor-pointer transition-colors" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
              </svg>
            </a>
            <a href="https://www.instagram.com/talesnspirits/?hl=en" target="_blank" rel="noopener noreferrer">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" className="text-[#F5EDDA] hover:text-white cursor-pointer transition-colors" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
              </svg>
            </a>
            <a href="https://www.linkedin.com/company/talesnspirits/" target="_blank" rel="noopener noreferrer">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" className="text-[#F5EDDA] hover:text-white cursor-pointer transition-colors" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
