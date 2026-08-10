'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ScrollExpandHero from '@/components/ui/ScrollExpandHero';

interface CategoryCard {
  id: number;
  title: string;
  image: string;
  description: string;
  icon: React.ReactNode;
}

const coffeeIcon =
<svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 640 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <path d="M192 384h192c53 0 96-43 96-96h32c70.6 0 128-57.4 128-128S582.6 32 512 32H120c-13.3 0-24 10.7-24 24v232c0 53 43 96 96 96zM512 96c35.3 0 64 28.7 64 64s-28.7 64-64 64h-32V96h32zm47.7 384H48.3c-47.6 0-61-64-36-64h583.3c25 0 11.8 64-35.9 64z" />
  </svg>;


const bakeryIcon =
<svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 576 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <path d="M288 0C108 0 0 93.4 0 169.14 0 199.44 24.24 224 64 224v256c0 17.67 16.12 32 36 32h376c19.88 0 36-14.33 36-32V224c39.76 0 64-24.56 64-54.86C576 93.4 468 0 288 0z" />
  </svg>;


const breakfastIcon =
<svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <path d="M368 128h.09m111.46-32h-91.06l8.92-35.66 38.32-13.05c8.15-2.77 13-11.43 10.65-19.71a16 16 0 0 0-20.54-10.73l-47 16a16 16 0 0 0-10.36 11.27L355.51 96H224.45c-8.61 0-16 6.62-16.43 15.23A16 16 0 0 0 224 128h2.75l1 8.66A8.3 8.3 0 0 0 236 144c39 0 73.66 10.9 100.12 31.52A121.9 121.9 0 0 1 371 218.07a123.4 123.4 0 0 1 10.12 29.51 7.83 7.83 0 0 0 3.29 4.88 72 72 0 0 1 26.38 86.43 7.92 7.92 0 0 0-.15 5.53A96 96 0 0 1 416 376c0 22.34-7.6 43.63-21.4 59.95a80.12 80.12 0 0 1-28.78 21.67 8 8 0 0 0-4.21 4.37 108.19 108.19 0 0 1-17.37 29.86 2.5 2.5 0 0 0 1.9 4.11h49.21a48.22 48.22 0 0 0 47.85-44.14L477.4 128h2.6a16 16 0 0 0 16-16.77c-.42-8.61-7.84-15.23-16.45-15.23z" />
    <path d="M108.69 320a23.87 23.87 0 0 1 17 7l15.51 15.51a4 4 0 0 0 5.66 0L162.34 327a23.87 23.87 0 0 1 17-7h196.58a8 8 0 0 0 8.08-7.92V312a40.07 40.07 0 0 0-32-39.2c-.82-29.69-13-54.54-35.51-72C295.67 184.56 267.85 176 236 176h-72c-68.22 0-114.43 38.77-116 96.8A40.07 40.07 0 0 0 16 312a8 8 0 0 0 8 8zm77.25 32a8 8 0 0 0-5.66 2.34l-22.14 22.15a20 20 0 0 1-28.28 0l-22.14-22.15a8 8 0 0 0-5.66-2.34h-69.4a15.93 15.93 0 0 0-15.76 13.17A65.22 65.22 0 0 0 16 376c0 30.59 21.13 55.51 47.26 56 2.43 15.12 8.31 28.78 17.16 39.47C93.51 487.28 112.54 496 134 496h132c21.46 0 40.49-8.72 53.58-24.55 8.85-10.69 14.73-24.35 17.16-39.47 26.13-.47 47.26-25.39 47.26-56a65.22 65.22 0 0 0-.9-10.83A15.93 15.93 0 0 0 367.34 352z" />
  </svg>;


const beverageIcon =
<svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.32297 2H4V0H8.67703L10.677 5H21V7H18.8824L18.0554 21.0587C18.0243 21.5873 17.5866 22 17.0571 22H6.9429C6.41343 22 5.97572 21.5873 5.94463 21.0587L5.11765 7H3V5H8.52297L7.32297 2ZM7.1211 7L7.29906 10.0252C9.97062 10.1354 11.2679 10.6301 12.36 11.067C13.4113 11.4875 14.28 11.8532 16.5867 11.9676L16.8789 7H7.1211Z" />
  </svg>;


const categories: CategoryCard[] = [
{
  id: 1,
  title: 'COFFEE',
  image: 'https://tancoffeeindia.com/food.jpg',
  description: 'Alienum phaedrum torquatos nec eu, vis detraxit periculis ex, nihil expetendis in mei an pericula.',
  icon: coffeeIcon
},
{
  id: 2,
  title: 'BAKERY',
  image: 'https://tancoffeeindia.com/food2.jpg',
  description: 'Freshly baked artisan bread with rich aroma and flavor for a delightful start.',
  icon: bakeryIcon
},
{
  id: 3,
  title: 'ALL DAY BREAKFAST',
  image: 'https://tancoffeeindia.com/food3.jpg',
  description: 'Tasty bites perfect for any time of day — from crispy treats to savory delights.',
  icon: breakfastIcon
},
{
  id: 4,
  title: 'INSPIRED BEVERAGES',
  image: 'https://tancoffeeindia.com/food4.jpg',
  description: 'Refreshing drinks to quench your thirst — from cool juices to warm, comforting sips.',
  icon: beverageIcon
}];


const sliderImages = [
{ src: 'https://tancoffeeindia.com/slider1.jpg', alt: 'Slide 1' },
{ src: 'https://tancoffeeindia.com/slider4.jpeg', alt: 'Slide 2' },
{ src: 'https://tancoffeeindia.com/slider5.jpg', alt: 'Slide 3' },
{ src: 'https://tancoffeeindia.com/slider3.jpg', alt: 'Slide 4' },
{ src: 'https://tancoffeeindia.com/slider6.jpg', alt: 'Slide 5' },
{ src: 'https://tancoffeeindia.com/slider2.jpg', alt: 'Slide 6' },
{ src: 'https://tancoffeeindia.com/pizza.jpg', alt: 'Slide 7' }];


export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [storyVisible, setStoryVisible] = useState(false);
  const storyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStoryVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );
    if (storyRef.current) {
      observer.observe(storyRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full overflow-hidden font-barlow">
      {/* Hero Section with Scroll Expansion */}
      <section className="relative w-full text-white">
        {/* Navigation floats above the hero at all times */}
        <div className="absolute top-0 left-0 right-0 z-50">
          <Navigation />
        </div>

        <ScrollExpandHero
          videoSrc="https://tancoffeeindia.com/assets/bg-video-CAeRS4ke.mp4"
          videoPoster="https://tancoffeeindia.com/slider1.jpg"
          bgImageSrc="https://res.cloudinary.com/dypniaoxa/image/upload/f_auto,q_auto/v1782987861/nvnitnogywr7z3wtzbnl.webp"
          bgOverlayOpacity={0.6}
        >
          {/* Tales & Spirits 3-Column Hero Content */}
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Desktop: 3 Columns (items-start alignment). Mobile/Tablet: Stacked vertically */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start min-h-[58vh] pt-2 pb-4">
              
              {/* LEFT COLUMN: Welcome Text, Main Heading, Description & Dividers */}
              <div className="lg:col-span-4 flex flex-col justify-start text-center lg:text-left z-20 space-y-4 max-w-xl mx-auto lg:mx-0 pt-2">
                <div className="flex flex-col items-center lg:items-start space-y-2">
                  <p className="text-sm sm:text-base lg:text-lg font-poppins italic font-light text-[#F5EDDA]">
                    - Welcome to Tales &amp; Spirits -
                  </p>
                  <div className="w-12 h-[2px] bg-[#3FBFBF]/80 my-1"></div>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-medium tracking-tight leading-snug text-white">
                  CRAFTED FLAVOURS &amp; MEMORABLE STORIES
                </h1>

                <div className="w-16 h-[1px] bg-white/30 my-2 mx-auto lg:mx-0"></div>

                <p className="text-xs sm:text-sm lg:text-base font-light text-gray-200 leading-relaxed">
                  Tales &amp; Spirits isn&apos;t just a bistro—it&apos;s an all-day social lounge where artisan brews, gourmet culinary creations, and craft beverages meet. Whether you&apos;re gathering with friends, celebrating special moments, or indulging in artisanal coffee and food, Tales &amp; Spirits is your ultimate sanctuary.
                </p>

                {/* Buttons on Mobile/Tablet view */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center lg:hidden pt-4 font-poppins">
                  <Link href="/menu">
                    <button className="bg-[#3FBFBF] text-[#F5EDDA] px-6 py-2.5 text-xs sm:text-sm font-semibold rounded-md hover:bg-[#2EA8A8] transition-colors w-full sm:w-auto uppercase tracking-wider shadow-md">
                      VIEW OUR MENU
                    </button>
                  </Link>
                  <Link href="/reserve">
                    <button className="bg-[#3FBFBF] text-[#F5EDDA] px-6 py-2.5 text-xs sm:text-sm font-semibold rounded-md hover:bg-[#2EA8A8] transition-colors w-full sm:w-auto uppercase tracking-wider shadow-md">
                      RESERVE A TABLE
                    </button>
                  </Link>
                </div>
              </div>

              {/* CENTER COLUMN: Center Portrait Video + CTA Buttons 32px BELOW Video */}
              <div className="lg:col-span-4 flex flex-col items-center justify-start h-[470px] lg:h-[485px] relative pointer-events-none">
                {/* Video occupies 400px top area from ScrollExpandHero */}
                <div className="mt-[432px] pointer-events-auto z-20">
                  <div className="hidden lg:flex flex-row gap-4 justify-center font-poppins">
                    <Link href="/menu">
                      <button className="bg-[#3FBFBF] text-[#F5EDDA] px-6 py-2.5 text-xs sm:text-sm font-semibold rounded-md hover:bg-[#2EA8A8] transition-colors uppercase tracking-wider shadow-xl hover:scale-105 transform">
                        VIEW OUR MENU
                      </button>
                    </Link>
                    <Link href="/reserve">
                      <button className="bg-[#3FBFBF] text-nowrap text-[#F5EDDA] px-6 py-2.5 text-xs sm:text-sm font-semibold rounded-md hover:bg-[#2EA8A8] transition-colors uppercase tracking-wider shadow-xl hover:scale-105 transform">
                        RESERVE A TABLE
                      </button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: Premium Feature List aligned to top baseline */}
              <div className="lg:col-span-4 flex flex-col justify-start text-left z-20 max-w-xl mx-auto lg:mx-0 bg-black/30 backdrop-blur-sm lg:bg-transparent lg:backdrop-blur-none p-5 lg:p-0 rounded-2xl border border-white/10 lg:border-none pt-2">
                <div className="flex flex-col items-center lg:items-start space-y-2 mb-4">
                  <p className="text-sm sm:text-base lg:text-lg font-poppins italic font-light text-[#F5EDDA]">
                    - The Experience -
                  </p>
                  <div className="w-12 h-[2px] bg-[#3FBFBF]/80 my-1"></div>
                </div>
                
                <div className="space-y-3 text-white">
                  <div className="flex items-start gap-3 border-b border-white/10 pb-2.5">
                    <span className="text-xl shrink-0">🍽️</span>
                    <div>
                      <h4 className="text-sm font-bold text-[#F5EDDA] tracking-wide">All Day Bistro</h4>
                      <p className="text-xs text-gray-300 font-light leading-snug">Breakfast, lunch &amp; dinner served fresh every day.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-b border-white/10 pb-2.5">
                    <span className="text-xl shrink-0">☕</span>
                    <div>
                      <h4 className="text-sm font-bold text-[#F5EDDA] tracking-wide">Artisan Coffee</h4>
                      <p className="text-xs text-gray-300 font-light leading-snug">Expertly brewed coffee using premium beans.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-b border-white/10 pb-2.5">
                    <span className="text-xl shrink-0">🍸</span>
                    <div>
                      <h4 className="text-sm font-bold text-[#F5EDDA] tracking-wide">Signature Cocktails</h4>
                      <p className="text-xs text-gray-300 font-light leading-snug">Crafted drinks inspired by timeless classics.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-b border-white/10 pb-2.5">
                    <span className="text-xl shrink-0">🍕</span>
                    <div>
                      <h4 className="text-sm font-bold text-[#F5EDDA] tracking-wide">Gourmet Food</h4>
                      <p className="text-xs text-gray-300 font-light leading-snug">Handcrafted pizzas, pasta and continental cuisine.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-b border-white/10 pb-2.5">
                    <span className="text-xl shrink-0">🎵</span>
                    <div>
                      <h4 className="text-sm font-bold text-[#F5EDDA] tracking-wide">Live Music &amp; Events</h4>
                      <p className="text-xs text-gray-300 font-light leading-snug">Weekend performances and memorable evenings.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-xl shrink-0">📍</span>
                    <div>
                      <h4 className="text-sm font-bold text-[#F5EDDA] tracking-wide">Multiple Locations</h4>
                      <p className="text-xs text-gray-300 font-light leading-snug">Visit the nearest Tales &amp; Spirits branch.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Scroll indicator */}
          <div className="mt-4 flex flex-col items-center gap-1 opacity-70">
            <div className="w-px h-8 bg-white/60 animate-pulse"></div>
            <svg className="w-4 h-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </ScrollExpandHero>
      </section>

      {/* Our Story Section */}
      <div className="bg-[#F5EDDA] w-full px-4 md:px-10 py-6 pt-16 flex flex-col lg:flex-row items-center justify-center gap-10">
        {/* Slider */}
        <div className="w-full lg:w-1/2 rounded-lg overflow-hidden shadow-lg">
          <div className="relative w-full" style={{ aspectRatio: '16/10' }}>
            {sliderImages.map((img, idx) =>
            <img
              key={idx}
              src={img.src}
              alt={img.alt}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              idx === currentSlide ? 'opacity-100' : 'opacity-0'}`
              } />

            )}
          </div>
          {/* Dots */}
          <div className="flex justify-center gap-2 py-3 bg-[#F5EDDA]">
            {sliderImages.map((_, idx) =>
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2 h-2 rounded-full transition-colors ${
              idx === currentSlide ? 'bg-[#3FBFBF]' : 'bg-[#D9D2C1]'}`
              }
              aria-label={`Go to slide ${idx + 1}`} />

            )}
          </div>
        </div>

        {/* Story Text */}
        <div
          ref={storyRef}
          className="w-full lg:w-1/2 relative z-40 text-center lg:text-left"
          style={{
            opacity: storyVisible ? 1 : 0,
            transform: storyVisible ? 'translateY(0)' : 'translateY(50px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease'
          }}>
          
          <h2 className="text-4xl font-extrabold text-[#1A1A17] leading-snug mt-2">WHERE STORIES BEGIN &amp; SPIRITS SOAR</h2>
          <p className="text-[#3D3D38] text-[0.9rem] md:text-[1.1rem] mt-6">
            Tales &amp; Spirits was born from a simple yet ambitious vision: to create an all-day bistro and social dining destination where culinary excellence, artisanal beverages, European café aesthetics, and warm hospitality come together seamlessly.
          </p>
          <p className="text-[#3D3D38] text-[0.9rem] md:text-[1.1rem] mt-4">
            And so, <strong>Tales &amp; Spirits</strong> was created—a café lounge that doesn&apos;t just serve food and drinks—but curates conversations, sparks creativity, and celebrates modern India and its evolving café culture.
          </p>
          <p className="text-[#3D3D38] text-[0.9rem] md:text-[1.1rem] mt-4">
            In a market crowded with predictable café chains, <strong>Tales &amp; Spirits</strong> offers something refreshingly unique. From artisanal mocktails and handcrafted coffees to wood-fired pizzas, gourmet pastas, and decadent desserts, every offering reflects our commitment to craftsmanship.
          </p>
          <Link href="/about">
            <button className="bg-[#3FBFBF] hover:bg-[#2EA8A8] text-[#F5EDDA] mt-6 px-6 py-3 rounded font-semibold transition-all duration-300">
              DISCOVER OUR STORY
            </button>
          </Link>
        </div>
      </div>

      {/* Categories Section */}
      <div className="bg-[#F5EDDA] flex items-center justify-center py-14 pb-6">
        <div className="flex flex-wrap justify-center z-[100] gap-8">
          {categories.map((cat) =>
          <div key={cat.id} className="flip-card perspective">
              <div className="flip-card-inner">
                {/* Front */}
                <div
                className="flip-card-front"
                style={{
                  backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.4), rgba(0,0,0,0)), url('${cat.image}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center center'
                }}>
                
                  <div className="w-full h-full flex flex-col items-center justify-end text-white p-6">
                    <div className="text-5xl mb-4">{cat.icon}</div>
                    <h2 className="text-2xl font-bold mb-2">{cat.title}</h2>
                  </div>
                </div>
                {/* Back */}
                <div
                className="flip-card-back"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.5)), url('${cat.image}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center center'
                }}>
                
                  <div className="text-white text-center p-6">
                    <div className="text-5xl flex justify-center mb-4">{cat.icon}</div>
                    <h2 className="text-2xl font-bold mb-2">{cat.title}</h2>
                    <p className="text-sm">{cat.description}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Instagram Section */}
      <div className="w-full bg-gradient-to-b from-[#F5EDDA] to-[#EDE5D0] flex flex-col items-center px-4 py-8 pb-12">
        <div className="w-full max-w-6xl">
          <iframe
            className="instagram-media w-full"
            src="https://www.instagram.com/talesnspirits/embed/?cr=1&v=14"
            allowFullScreen={true}
            frameBorder="0"
            height="700"
            scrolling="no"
            style={{
              background: 'white',
              maxWidth: '100%',
              borderRadius: '3px',
              border: '1px solid rgb(219, 219, 219)',
              boxShadow: 'none',
              display: 'block',
              margin: '0px 0px 12px',
              minWidth: '326px',
              padding: '0px'
            }} />
          
        </div>
      </div>

      <Footer />
    </div>);

}