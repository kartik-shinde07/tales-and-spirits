'use client';

import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const founders = [
{
  name: 'Shivank Verma',
  role: 'Founder',
  image: 'https://tancoffeeindia.com/shivank.jpg'
},
{
  name: 'Nishant Mitthal',
  role: 'Founder',
  image: 'https://tancoffeeindia.com/nishant.jpg'
}];


const coreTeam = [
{
  name: 'Simran Sehgal Adlakha',
  role: 'Brand Head',
  image: 'https://tancoffeeindia.com/simran.jpg'
},
{
  name: 'Hamid',
  role: 'Head Chef & CMO (India)',
  image: 'https://tancoffeeindia.com/hamid.jpg'
},
{
  name: 'Aman Sharma',
  role: 'India Head',
  image: 'https://tancoffeeindia.com/aman.jpg'
},
{
  name: 'Asim',
  role: 'Supply Chain Head',
  image: 'https://tancoffeeindia.com/asim.jpg'
}];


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
                    In 2023, two friends—Shivank Verma and Nishant Mitthal—looked around the coffee scene in Delhi and saw the same story on repeat: overpriced global chains with impersonal vibes, and local joints that missed the mark on quality or ambience. The duo knew that India, with its rich coffee estates and a rising wave of Gen Z culture, was ready for something better—something authentically Indian yet globally aspirational.
                  </p>
                  <p>
                    And so, <span className="font-bold text-[#3FBFBF]">Tan Coffee</span> was born—a coffee chain that doesn&apos;t just serve coffee—but curates conversations, sparks creativity, and celebrates modern India and its evolving coffee culture.
                  </p>
                  <p>
                    In a market crowded with predictable café chains and cookie-cutter coffee menus, Tan Coffee is brewing something refreshingly different. The brand is disrupting the Indian coffee landscape with its distinct personality.
                  </p>
                  <p>
                    At <strong>TAN</strong>, we are committed to ethically sourced beans from the country&apos;s finest estates—personally roasted in our house profile. Every sip is a tribute to India&apos;s underappreciated coffee-growing legacy—refined, aromatic, and crafted to global standards.
                  </p>
                  <p>
                    We have slowly and steadily become a destination for those who appreciate a quality food experience with their beverage. From <span className="font-semibold text-[#3FBFBF]">wood-fired pizzas</span>, <span className="font-semibold text-[#3FBFBF]">open toasts</span>, and <span className="font-semibold text-[#3FBFBF]">croissants</span> to continental and Mexican-inspired dishes—the menu is an eclectic blend of comfort and curiosity, tailored to the experimental Indian palate.
                  </p>
                  <p>
                    With over <strong>250,000 cups</strong> sold in just a year and a fast-expanding footprint across North and South India, Tan Coffee isn&apos;t just growing—it&apos;s thriving.
                  </p>
                  <p>
                    Each Tan Coffee outlet is more than a coffee shop—it&apos;s an experience. From one brew to a brewing revolution, we are <span className="font-semibold text-[#3FBFBF]">India&apos;s answer to the global coffee experience</span>— local beans, global vibes, and zero pretension.
                  </p>
                  <p>
                    Since launching our first outlet, we&apos;ve expanded at record speed with <strong>18 outlets in under 18 months</strong>, spanning Delhi NCR, Punjab, Telangana, Uttar Pradesh, Hyderabad—and now reaching the tech corridors of Bangalore.
                  </p>
                  <p>
                    We&apos;re building something far more personal: a brand that speaks the language of India&apos;s youth, values its roots, and dares to reimagine what a modern coffee chain can be.
                  </p>
                  <p className="font-semibold text-[#3FBFBF]">
                    It&apos;s not just about coffee—it&apos;s about culture, conversations, and community.
                  </p>
                </div>
              </div>

              {/* Side Image */}
              <div className="lg:w-1/3">
                <div className="sticky top-8">
                  <img
                    src="https://tancoffeeindia.com/slider1.jpg"
                    alt="Tan Coffee ambiance"
                    className="w-full rounded-2xl shadow-xl object-cover"
                    style={{ aspectRatio: '3/4' }} />
                  
                  <div className="mt-6 bg-gradient-to-br from-[#3FBFBF] to-[#2EA8A8] rounded-xl p-6 text-white">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-[#F5EDDA]">250K+</div>
                      <div className="text-sm text-[#F5EDDA]/80 mt-1">Cups Served</div>
                    </div>
                    <div className="h-px bg-[#F5EDDA]/30 my-4"></div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-[#F5EDDA]">35+</div>
                      <div className="text-sm text-[#F5EDDA]/80 mt-1">Brew Stations</div>
                    </div>
                    <div className="h-px bg-[#F5EDDA]/30 my-4"></div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-[#F5EDDA]">2023</div>
                      <div className="text-sm text-[#F5EDDA]/80 mt-1">Founded</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Founders Section */}
            <div className="mt-20">
              <h1 className="text-3xl md:text-4xl font-extrabold text-center text-[#3FBFBF] mb-12 tracking-wide uppercase">
                THE CREW BEHIND THE BREW
              </h1>
              <div className="flex flex-wrap justify-center gap-10 mb-16">
                {founders.map((founder) =>
                <div key={founder.name} className="team-card text-center">
                    <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-[#3FBFBF] shadow-xl mb-4">
                      <img
                      src={founder.image}
                      alt={founder.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://tancoffeeindia.com/tan.jpg';
                      }} />
                    
                    </div>
                    <h3 className="text-xl font-bold text-[#3FBFBF]">{founder.name}</h3>
                    <p className="text-[#6B6B63] mt-1">{founder.role}</p>
                  </div>
                )}
              </div>

              {/* Core Team */}
              <h2 className="text-2xl md:text-3xl font-bold text-center text-[#3FBFBF] mb-10 tracking-wide">
                Core Team
              </h2>
              <div className="flex flex-wrap justify-center gap-8">
                {coreTeam.map((member) =>
                <div key={member.name} className="team-card text-center">
                    <div className="w-36 h-36 mx-auto rounded-full overflow-hidden border-4 border-[#2EA8A8] shadow-lg mb-4">
                      <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://tancoffeeindia.com/tan.jpg';
                      }} />
                    
                    </div>
                    <h3 className="text-lg font-bold text-[#3FBFBF]">{member.name}</h3>
                    <p className="text-[#6B6B63] text-sm mt-1">{member.role}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>);

}