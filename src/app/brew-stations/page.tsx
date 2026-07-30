'use client';

import React, { useEffect, useRef, useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { brewStations, BrewStation } from '@/data/brew-stations';

function BrewStationCard({ station }: { station: BrewStation }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`flex flex-col ${station.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 bg-gradient-to-br from-[#3FBFBF] to-[#2EA8A8] rounded-2xl shadow-xl p-6 md:p-10 border border-[#F5EDDA]/20 brew-card`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(40px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease'
      }}>
      
      <img
        src={station.image}
        alt={station.name}
        className="w-full md:w-1/2 h-64 rounded-md object-cover shadow-md"
        loading="lazy" />
      
      <div className="w-full md:w-1/2 text-[#F5EDDA]">
        <h3 className="text-2xl md:text-3xl font-bold text-[#F5EDDA] mb-3 tracking-wide">{station.name}</h3>
        {station.description && (
          <p className="text-[#F5EDDA]/90 italic text-base md:text-lg mb-3 leading-relaxed">{station.description}</p>
        )}
        <div className="mb-4">
          <p className="font-medium text-lg md:text-xl whitespace-pre-line">{station.address}</p>
        </div>
        <div className="flex items-center text-sm md:text-lg space-x-2 mb-4 text-[#F5EDDA]/80">
          <svg className="w-5 h-5 text-[#F5EDDA] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.86 19.86 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 13 13 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 10.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 13 13 0 0 0 2.8.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>{station.phone}</span>
        </div>
        <p className="text-sm md:text-[1rem] text-[#F5EDDA] font-semibold tracking-wide">{station.hours}</p>
        <div className="flex space-x-4 mt-4">
          <a
            href={station.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${station.name} on Google Maps`}
            className="flex items-center gap-2 bg-[#F5EDDA] text-[#3FBFBF] px-4 py-2 hover:text-[#2EA8A8] rounded-full text-sm font-semibold hover:bg-[#EDE5D0] transition-colors">
            
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 384 512" className="text-lg" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
              <path d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z" />
            </svg>
          </a>
          <button
            aria-label={`Share ${station.name}`}
            className="flex items-center gap-2 bg-[#2EA8A8] border border-[#F5EDDA] text-[#F5EDDA] px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#1A1A17]/20 transition-colors">
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" className="text-lg" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
              <path d="M352 320c-22.608 0-43.387 7.819-59.79 20.895l-102.486-64.054a96.551 96.551 0 0 0 0-41.683l102.486-64.054C308.613 184.181 329.392 192 352 192c53.019 0 96-42.981 96-96S405.019 0 352 0s-96 42.981-96 96c0 7.158.79 14.13 2.276 20.841L155.79 180.895C139.387 167.819 118.608 160 96 160c-53.019 0-96 42.981-96 96s42.981 96 96 96c22.608 0 43.387-7.819 59.79-20.895l102.486 64.054A96.301 96.301 0 0 0 256 416c0 53.019 42.981 96 96 96s96-42.981 96-96-42.981-96-96-96z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BrewStationsPage() {
  return (
    <div className="font-barlow bg-[#F5EDDA] max-w-[100vw]">
      <Navigation />
      <div className="min-h-[90vh] max-w-[100vw]">
        <h2 className="text-3xl md:text-4xl mt-10 font-extrabold text-[#3FBFBF] text-center tracking-wide drop-shadow-lg">
          BREW STATIONS
        </h2>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
          {brewStations.map((station) => (
            <BrewStationCard key={station.id} station={station} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}