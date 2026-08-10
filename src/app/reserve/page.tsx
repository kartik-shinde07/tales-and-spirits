'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { officialBranches, Branch } from '@/data/branches';

export default function ReservePage() {
  const [selectedBranchId, setSelectedBranchId] = useState<string>(officialBranches[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeBranch = officialBranches.find((b) => b.id === selectedBranchId) || officialBranches[0];

  const handleCopyPhone = (branch: Branch) => {
    navigator.clipboard.writeText(branch.phone.replace(/\s+/g, ''));
    setCopiedId(branch.id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const handleBranchClick = (branchId: string) => {
    setSelectedBranchId(branchId);
    // Smooth scroll down to details section on smaller screens
    const element = document.getElementById('branch-details-section');
    if (element && window.innerWidth < 1024) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="font-barlow bg-[#F5EDDA] min-h-screen max-w-[100vw] overflow-x-hidden text-[#1E5E5E]">
      <Navigation />

      {/* PAGE HERO */}
      <section className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 text-center bg-gradient-to-b from-[#2EA8A8]/10 via-[#F5EDDA] to-[#F5EDDA]">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#3FBFBF]/15 text-[#1E5E5E] font-bold text-xs md:text-sm uppercase tracking-widest mb-4">
            Direct Branch Contact Directory
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#3FBFBF] tracking-tight drop-shadow-sm mb-6 uppercase">
            Reserve Your Table
          </h1>
          <p className="text-lg md:text-xl text-[#2EA8A8] font-semibold leading-relaxed max-w-3xl mx-auto">
            Select your preferred Tales & Spirits branch and contact them directly for reservations.
          </p>
        </div>
      </section>

      {/* MAIN CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-16">
        
        {/* RESERVATION INFORMATION BOX & WHY NO ONLINE BOOKING */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* RESERVATION INFORMATION BOX */}
          <div className="bg-gradient-to-br from-[#3FBFBF] to-[#2EA8A8] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-[#F5EDDA]/30 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">📞</span>
                <h2 className="text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-[#F5EDDA]">
                  Direct Reservation Policy
                </h2>
              </div>
              <div className="space-y-3 text-sm sm:text-base text-[#F5EDDA]/95 leading-relaxed font-medium">
                <p className="font-semibold text-base sm:text-lg text-white">
                  Reservations are confirmed only through direct contact with the selected branch.
                </p>
                <p>
                  Please call the branch before visiting to ensure availability and prompt seating.
                </p>
                <p className="italic text-[#F5EDDA]/80">
                  Walk-ins are always welcome depending on availability.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-[#F5EDDA]/20 flex items-center gap-2 text-xs font-bold text-[#F5EDDA] uppercase tracking-wider">
              <span>✦ Instant Confirmation via Phone / WhatsApp</span>
            </div>
          </div>

          {/* WHY NO ONLINE BOOKING BOX */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-[#3FBFBF]/20 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🤝</span>
                <h2 className="text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-[#3FBFBF]">
                  Why Direct Contact Only?
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#1E5E5E]/90 leading-relaxed font-medium">
                We intentionally avoid online booking requests because missed emails or delayed confirmations can create a poor customer experience. We prefer customers to directly contact the selected branch for immediate table confirmation and personalized service.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#3FBFBF]/10 text-xs font-bold text-[#2EA8A8] uppercase tracking-wider">
              ✓ Direct Hospitality & Personal Care
            </div>
          </div>

        </div>

        {/* BRANCH SELECTION CARDS SECTION */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-[#3FBFBF] uppercase tracking-wide">
              Official Branches
            </h2>
            <p className="text-sm md:text-base text-[#1E5E5E]/80 mt-1">
              Select a branch card below to expand its full details and quick action buttons.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {officialBranches.map((branch) => {
              const isSelected = selectedBranchId === branch.id;
              return (
                <div
                  key={branch.id}
                  onClick={() => handleBranchClick(branch.id)}
                  className={`cursor-pointer rounded-3xl overflow-hidden transition-all duration-300 flex flex-col justify-between border-2 ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#3FBFBF] to-[#2EA8A8] text-white border-[#F5EDDA] shadow-2xl scale-[1.02] ring-4 ring-[#3FBFBF]/30'
                      : 'bg-white text-[#1E5E5E] border-transparent hover:border-[#3FBFBF]/40 shadow-lg hover:shadow-xl hover:-translate-y-1'
                  }`}
                >
                  <div>
                    {/* IMAGE + CITY BADGE */}
                    <div className="relative h-52 w-full overflow-hidden">
                      <img
                        src={branch.image}
                        alt={branch.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute top-4 right-4 bg-[#F5EDDA] text-[#1E5E5E] text-xs font-black px-3 py-1 rounded-full shadow-md uppercase tracking-wider">
                        {branch.city}
                      </div>
                      {isSelected && (
                        <div className="absolute bottom-3 left-3 bg-[#F5EDDA] text-[#1E5E5E] text-xs font-black px-3 py-1 rounded-full shadow-md uppercase tracking-wider flex items-center gap-1">
                          <span>✓ Active Selection</span>
                        </div>
                      )}
                    </div>

                    {/* CARD CONTENT */}
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className={`text-xl font-bold leading-snug ${isSelected ? 'text-[#F5EDDA]' : 'text-[#3FBFBF]'}`}>
                          {branch.name}
                        </h3>
                        <p className={`text-xs mt-1 leading-relaxed ${isSelected ? 'text-[#F5EDDA]/90' : 'text-[#1E5E5E]/80'}`}>
                          {branch.address}
                        </p>
                      </div>

                      {/* KEY INFORMATION & PLACEHOLDERS */}
                      <div className={`space-y-2 text-xs font-medium ${isSelected ? 'text-[#F5EDDA]/95' : 'text-[#1E5E5E]/90'}`}>
                        <div className="flex items-center gap-2">
                          <span>⏰</span>
                          <span><strong>Hours:</strong> {branch.hours}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span>📞</span>
                          <span><strong>Phone:</strong> {branch.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span>📍</span>
                          <span><strong>Distance:</strong> {branch.distance}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span>🅿️</span>
                          <span><strong>Parking:</strong> {branch.parking}</span>
                        </div>
                      </div>

                      {/* FEATURE BADGES */}
                      <div className="pt-2 flex flex-wrap gap-1.5 text-[11px] font-bold">
                        <span className={`px-2.5 py-1 rounded-full ${isSelected ? 'bg-[#F5EDDA]/20 text-[#F5EDDA]' : 'bg-[#F5EDDA] text-[#1E5E5E]'}`}>
                          🪑 Indoor Seating
                        </span>
                        {branch.outdoorSeating && (
                          <span className={`px-2.5 py-1 rounded-full ${isSelected ? 'bg-[#F5EDDA]/20 text-[#F5EDDA]' : 'bg-[#F5EDDA] text-[#1E5E5E]'}`}>
                            🌿 Outdoor Seating
                          </span>
                        )}
                        <span className={`px-2.5 py-1 rounded-full ${isSelected ? 'bg-[#F5EDDA]/20 text-[#F5EDDA]' : 'bg-[#F5EDDA] text-[#1E5E5E]'}`}>
                          👨‍👩‍👧 Family Friendly
                        </span>
                        <span className={`px-2.5 py-1 rounded-full ${isSelected ? 'bg-[#F5EDDA]/20 text-[#F5EDDA]' : 'bg-[#F5EDDA] text-[#1E5E5E]'}`}>
                          👥 Groups Suitable
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* QUICK ACTION BUTTONS INSIDE CARD */}
                  <div className="p-6 pt-0 space-y-2">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <a
                        href={`tel:${branch.phone.replace(/\s+/g, '')}`}
                        onClick={(e) => e.stopPropagation()}
                        className={`flex items-center justify-center gap-1.5 py-2.5 rounded-full font-bold uppercase tracking-wider transition-colors ${
                          isSelected
                            ? 'bg-[#F5EDDA] text-[#1E5E5E] hover:bg-white'
                            : 'bg-[#3FBFBF] text-white hover:bg-[#2EA8A8]'
                        }`}
                      >
                        <span>📞</span> Call Now
                      </a>

                      <a
                        href={branch.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center justify-center gap-1.5 py-2.5 rounded-full font-bold uppercase tracking-wider bg-[#25D366] text-white hover:bg-[#20ba5a] transition-colors"
                      >
                        <span>💬</span> WhatsApp
                      </a>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <a
                        href={branch.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`flex items-center justify-center gap-1.5 py-2 rounded-full font-bold uppercase tracking-wider transition-colors ${
                          isSelected
                            ? 'bg-[#1E5E5E] text-[#F5EDDA] hover:bg-[#164747]'
                            : 'bg-[#1E5E5E] text-white hover:bg-[#164747]'
                        }`}
                      >
                        <span>📍</span> Maps
                      </a>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyPhone(branch);
                        }}
                        className={`flex items-center justify-center gap-1.5 py-2 rounded-full font-bold uppercase tracking-wider transition-colors ${
                          isSelected
                            ? 'bg-[#F5EDDA]/20 text-[#F5EDDA] hover:bg-[#F5EDDA]/30'
                            : 'bg-gray-100 text-[#1E5E5E] hover:bg-gray-200'
                        }`}
                      >
                        <span>📋</span> {copiedId === branch.id ? 'Copied!' : 'Copy Phone'}
                      </button>
                    </div>

                    <div className="pt-2 text-center">
                      <span className={`text-xs font-extrabold uppercase tracking-wider ${isSelected ? 'text-[#F5EDDA]' : 'text-[#3FBFBF]'}`}>
                        {isSelected ? '✓ Detailed Info Expanded Below' : 'Click to View Full Details ↓'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* EXPANDED BRANCH DETAILS SECTION */}
        <section id="branch-details-section" className="scroll-mt-24">
          <div className="bg-gradient-to-br from-[#1E5E5E] to-[#164747] text-[#F5EDDA] rounded-3xl p-6 sm:p-10 shadow-2xl border border-[#3FBFBF]/30">
            
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8 pb-6 border-b border-[#F5EDDA]/15">
              <div>
                <span className="bg-[#3FBFBF] text-white text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider">
                  Expanded Branch Overview
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
                  {activeBranch.name}
                </h2>
                <p className="text-sm text-[#F5EDDA]/80 mt-1 italic">
                  {activeBranch.description}
                </p>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={`tel:${activeBranch.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 bg-[#F5EDDA] text-[#1E5E5E] hover:bg-white px-5 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 shadow-md"
                >
                  <span>📞</span> Call Branch
                </a>

                <a
                  href={activeBranch.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[#25D366] text-white hover:bg-[#20ba5a] px-5 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 shadow-md"
                >
                  <span>💬</span> WhatsApp
                </a>

                <a
                  href={activeBranch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[#3FBFBF] text-white hover:bg-[#2EA8A8] px-5 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 shadow-md"
                >
                  <span>📍</span> Open in Google Maps
                </a>
              </div>
            </div>

            {/* EXPANDED DETAILS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
              
              <div className="bg-[#F5EDDA]/10 p-5 rounded-2xl border border-[#F5EDDA]/10 space-y-1">
                <span className="text-xs font-bold text-[#3FBFBF] uppercase tracking-wider block">📍 Address</span>
                <p className="font-semibold text-white leading-relaxed">{activeBranch.address}</p>
              </div>

              <div className="bg-[#F5EDDA]/10 p-5 rounded-2xl border border-[#F5EDDA]/10 space-y-1">
                <span className="text-xs font-bold text-[#3FBFBF] uppercase tracking-wider block">📞 Phone Number</span>
                <p className="font-bold text-white text-base">{activeBranch.phone}</p>
                <button
                  onClick={() => handleCopyPhone(activeBranch)}
                  className="text-xs text-[#F5EDDA] underline hover:text-white mt-1 block"
                >
                  {copiedId === activeBranch.id ? '✓ Copied to Clipboard' : 'Copy Phone Number'}
                </button>
              </div>

              <div className="bg-[#F5EDDA]/10 p-5 rounded-2xl border border-[#F5EDDA]/10 space-y-1">
                <span className="text-xs font-bold text-[#3FBFBF] uppercase tracking-wider block">⏰ Opening Hours</span>
                <p className="font-semibold text-white">{activeBranch.hours}</p>
              </div>

              <div className="bg-[#F5EDDA]/10 p-5 rounded-2xl border border-[#F5EDDA]/10 space-y-1">
                <span className="text-xs font-bold text-[#3FBFBF] uppercase tracking-wider block">🌟 Best Time To Visit</span>
                <p className="font-semibold text-white">{activeBranch.bestTimeToVisit}</p>
              </div>

              <div className="bg-[#F5EDDA]/10 p-5 rounded-2xl border border-[#F5EDDA]/10 space-y-1">
                <span className="text-xs font-bold text-[#3FBFBF] uppercase tracking-wider block">🪑 Seating Information</span>
                <p className="font-semibold text-white">{activeBranch.seatingInfo}</p>
              </div>

              <div className="bg-[#F5EDDA]/10 p-5 rounded-2xl border border-[#F5EDDA]/10 space-y-1">
                <span className="text-xs font-bold text-[#3FBFBF] uppercase tracking-wider block">🅿️ Parking Information</span>
                <p className="font-semibold text-white">{activeBranch.parking}</p>
              </div>

              <div className="bg-[#F5EDDA]/10 p-5 rounded-2xl border border-[#F5EDDA]/10 space-y-1 lg:col-span-3">
                <span className="text-xs font-bold text-[#3FBFBF] uppercase tracking-wider block">🏛 Nearby Landmark</span>
                <p className="font-semibold text-white">{activeBranch.nearbyLandmark}</p>
              </div>

            </div>

          </div>
        </section>

      </div>

      <Footer />
    </div>
  );
}
