'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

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
      {/* Hero Section */}
      <section className="relative w-full lg:min-h-screen text-white overflow-hidden">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
          poster="https://tancoffeeindia.com/slider1.jpg">
          
          <source src="https://tancoffeeindia.com/assets/bg-video-CAeRS4ke.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60 z-10"></div>

        {/* Navigation */}
        <div className="relative z-30">
          <Navigation />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 min-h-[70vh] md:min-h-[60vh] flex items-end justify-center px-4 sm:px-6 lg:px-8 py-6 text-center">
          <div className="max-w-2xl px-4">
            <p className="text-sm md:text-lg lg:text-xl font-poppins italic mb-3 font-light">- Welcome to TAN Coffee -</p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-medium mb-6">OUR PASSION IS IN OUR COFFEE</h1>
            <p className="mb-6 text-xs md:text-sm lg:text-lg font-light text-gray-300">
              Tan Coffee isn&apos;t just a place—it&apos;s a journey of aroma, taste, and experience. Whether you&apos;re meeting friends, working solo, or simply craving a perfect cup, Tan Coffee is your go-to destination for specialty brews and soulful bites.
            </p>
            <div className="flex flex-col items-center md:flex-row gap-3 justify-center font-poppins">
              <Link href="/menu">
                <button className="bg-[#AD632E] text-[#F2DCB4] px-6 py-2 w-auto text-sm sm:text-base rounded-md hover:bg-[#A4713B] transition-colors">
                  VIEW OUR MENU
                </button>
              </Link>
              <Link href="/contact">
                <button className="bg-[#AD632E] text-nowrap text-[#F2DCB4] px-6 py-2 w-auto text-sm sm:text-base rounded-md hover:bg-[#A4713B] transition-colors">
                  PARTNER WITH US
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-1 opacity-70">
          <div className="w-px h-8 bg-white/60 animate-pulse"></div>
          <svg className="w-4 h-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* Our Story Section */}
      <div className="bg-white w-full px-4 md:px-10 py-6 pt-16 flex flex-col lg:flex-row items-center justify-center gap-10">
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
          <div className="flex justify-center gap-2 py-3 bg-white">
            {sliderImages.map((_, idx) =>
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2 h-2 rounded-full transition-colors ${
              idx === currentSlide ? 'bg-[#AD632E]' : 'bg-gray-300'}`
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
          
          <h2 className="text-4xl font-extrabold text-black leading-snug mt-2">IF IT&apos;S COFFEE, IT&apos;S TAN</h2>
          <p className="text-gray-600 text-[0.9rem] md:text-[1.1rem] mt-6">
            In 2023, two friends—<strong>Shivank Verma</strong> and <strong>Nishant Mitthal</strong>—looked around the coffee scene in Delhi and saw the same story on repeat: overpriced global chains with impersonal vibes, and local joints that missed the mark on quality or ambience. The duo knew that India, with its rich coffee estates and a rising wave of Gen Z culture, was ready for something better—something authentically Indian yet globally aspirational.
          </p>
          <p className="text-gray-600 text-[0.9rem] md:text-[1.1rem] mt-4">
            And so, <strong>Tan Coffee</strong> was born—a coffee chain that doesn&apos;t just serve coffee—but curates conversations, sparks creativity, and celebrates modern India and its evolving coffee culture.
          </p>
          <p className="text-gray-600 text-[0.9rem] md:text-[1.1rem] mt-4">
            In a market crowded with predictable café chains and cookie-cutter coffee menus, <strong>Tan Coffee</strong> is brewing something refreshingly different. The brand is disrupting the Indian coffee landscape with its distinct personality.
          </p>
          <Link href="/about">
            <button className="bg-[#AD632E] hover:bg-[#A4713B] text-[#F2DCB4] mt-6 px-6 py-3 rounded font-semibold transition-all duration-300">
              DISCOVER OUR STORY
            </button>
          </Link>
        </div>
      </div>

      {/* Categories Section */}
      <div className="bg-white flex items-center justify-center py-14 pb-6">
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
      <div className="w-full bg-gradient-to-b from-white to-gray-100 flex flex-col items-center px-4 py-8 pb-12">
        <div className="w-full max-w-6xl">
          <iframe
            className="instagram-media w-full"
            src="https://www.instagram.com/tancoffeeindia/embed/?cr=1&v=14"
            allowFullScreen={true}
            frameBorder="0"
            height="989"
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