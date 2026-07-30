'use client';

import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const founders = [
  {
    name: 'Rohit Khandelwal',
    role: 'Co-Founder & Culinary Visionary',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Ananya Sharma',
    role: 'Co-Founder & Hospitality Lead',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400'
  }
];

const coreTeam = [
  {
    name: 'Chef Vikramaditya',
    role: 'Executive Head Chef',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300'
  },
  {
    name: 'Siddharth Deshmukh',
    role: 'Master Mixologist & Beverage Director',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300'
  },
  {
    name: 'Meera Kulkarni',
    role: 'Brand Experience & Interior Director',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300'
  },
  {
    name: 'Aditya Mehta',
    role: 'Head of Operations & Quality',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300'
  }
];

export default function AboutPage() {
  return (
    <div className="font-barlow bg-[#F5EDDA] max-w-[100vw]">
      <Navigation />
      <div className="min-h-[90vh] max-w-[100vw]">
        <div className="bg-transparent py-10 px-4">
          <div className="container mx-auto max-w-6xl">
            {/* Brand Story */}
            <div className="flex flex-col lg:flex-row gap-12 items-start">
              {/* Story Text */}
              <div className="lg:w-2/3">
                <h1 className="text-4xl md:text-5xl font-bold text-[#3FBFBF] mb-8 tracking-wide">The Brand Story</h1>
                <div className="space-y-5 text-[#3D3D38] text-base md:text-lg leading-relaxed">
                  <p>
                    Tales & Spirits was born from a simple yet ambitious vision: to create an all-day bistro and social dining destination where culinary excellence, artisanal beverages, and warm hospitality come together seamlessly.
                  </p>
                  <p>
                    At <span className="font-bold text-[#3FBFBF]">Tales & Spirits</span>, we believe that dining is more than just nourishment — it is a ritual of connection, celebration, and storytelling. Every outlet is designed as an inviting, aesthetic sanctuary where guests can relax, indulge, and create unforgettable memories.
                  </p>
                  <p>
                    Our culinary team brings together global flavours and locally sourced premium ingredients to craft a diverse menu. From handcrafted <span className="font-semibold text-[#3FBFBF]">artisanal mocktails</span> and <span className="font-semibold text-[#3FBFBF]">specialty espresso sips</span> to wood-fired pizzas, gourmet pastas, vibrant bowls, and decadent desserts, every offering reflects our commitment to craftsmanship.
                  </p>
                  <p>
                    Rooted in modern gastronomy and timeless hospitality, Tales & Spirits has expanded across key urban destinations including <span className="font-semibold text-[#3FBFBF]">SB Road, Hunters Bistro Balewadi, Viman Nagar, and Magarpatta in Pune</span>, alongside signature outlets in <span className="font-semibold text-[#3FBFBF]">Nagpur, Nashik, and Kolhapur</span>.
                  </p>
                  <p>
                    While each location carries its own distinct interior aesthetic and local charm, they all share the unifying Tales & Spirits ethos: uncompromised quality, creative gastronomy, and effortless comfort.
                  </p>
                  <p>
                    With over <strong>500,000+ delighted guests</strong> served, we continue to redefine the bistro and café culture across Maharashtra, offering a space where every visit tells a story.
                  </p>
                  <p className="font-semibold text-[#3FBFBF]">
                    It&apos;s not just a café or restaurant — it&apos;s where extraordinary food, inspired drinks, and great conversations meet.
                  </p>
                </div>
              </div>

              {/* Side Image & Statistics */}
              <div className="lg:w-1/3">
                <div className="sticky top-8">
                  <img
                    src="https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770099008/zel7ylcfpxurnvsgeamk.png"
                    alt="Tales & Spirits Ambiance"
                    className="w-full rounded-2xl shadow-xl object-cover"
                    style={{ aspectRatio: '3/4' }}
                  />
                  
                  <div className="mt-6 bg-gradient-to-br from-[#3FBFBF] to-[#2EA8A8] rounded-xl p-6 text-white shadow-lg">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-[#F5EDDA]">500K+</div>
                      <div className="text-sm text-[#F5EDDA]/90 mt-1 font-medium">Happy Guests Served</div>
                    </div>
                    <div className="h-px bg-[#F5EDDA]/30 my-4"></div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-[#F5EDDA]">7</div>
                      <div className="text-sm text-[#F5EDDA]/90 mt-1 font-medium">Iconic Destinations</div>
                    </div>
                    <div className="h-px bg-[#F5EDDA]/30 my-4"></div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-[#F5EDDA]">50+</div>
                      <div className="text-sm text-[#F5EDDA]/90 mt-1 font-medium">Signature Dishes &amp; Brews</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Founders & Visionaries Section */}
            <div className="mt-20">
              <h1 className="text-3xl md:text-4xl font-extrabold text-center text-[#3FBFBF] mb-12 tracking-wide uppercase">
                THE CREW BEHIND THE TALES
              </h1>
              <div className="flex flex-wrap justify-center gap-10 mb-16">
                {founders.map((founder) => (
                  <div key={founder.name} className="team-card text-center">
                    <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-[#3FBFBF] shadow-xl mb-4">
                      <img
                        src={founder.image}
                        alt={founder.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770099008/zel7ylcfpxurnvsgeamk.png';
                        }}
                      />
                    </div>
                    <h3 className="text-xl font-bold text-[#3FBFBF]">{founder.name}</h3>
                    <p className="text-[#6B6B63] mt-1 font-medium">{founder.role}</p>
                  </div>
                ))}
              </div>

              {/* Core Team */}
              <h2 className="text-2xl md:text-3xl font-bold text-center text-[#3FBFBF] mb-10 tracking-wide">
                Core Leadership &amp; Culinary Team
              </h2>
              <div className="flex flex-wrap justify-center gap-8">
                {coreTeam.map((member) => (
                  <div key={member.name} className="team-card text-center">
                    <div className="w-36 h-36 mx-auto rounded-full overflow-hidden border-4 border-[#2EA8A8] shadow-lg mb-4">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1770099008/zel7ylcfpxurnvsgeamk.png';
                        }}
                      />
                    </div>
                    <h3 className="text-lg font-bold text-[#3FBFBF]">{member.name}</h3>
                    <p className="text-[#6B6B63] text-sm mt-1 font-medium">{member.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}