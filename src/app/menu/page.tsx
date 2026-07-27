import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const menuPages = [
{ src: 'https://tancoffeeindia.com/menu-files/m2.jpg', alt: 'Menu Page 1 - Beverages' },
{ src: 'https://tancoffeeindia.com/menu-files/m3.jpg', alt: 'Menu Page 2 - Black Gold' },
{ src: 'https://tancoffeeindia.com/menu-files/m4.jpg', alt: 'Menu Page 3 - Hot White' },
{ src: 'https://tancoffeeindia.com/menu-files/m5.jpg', alt: 'Menu Page 4 - Cold Coffee' },
{ src: 'https://tancoffeeindia.com/menu-files/m6.jpg', alt: 'Menu Page 5 - Specialty' },
{ src: 'https://tancoffeeindia.com/menu-files/m7.jpg', alt: 'Menu Page 6 - Beverages' },
{ src: 'https://tancoffeeindia.com/menu-files/m8.jpg', alt: 'Menu Page 7 - Food' },
{ src: 'https://tancoffeeindia.com/menu-files/m9.jpg', alt: 'Menu Page 8 - Breakfast' },
{ src: 'https://tancoffeeindia.com/menu-files/m10.jpg', alt: 'Menu Page 9 - Bakery' },
{ src: 'https://tancoffeeindia.com/menu-files/m11.jpg', alt: 'Menu Page 10 - Sandwiches' },
{ src: 'https://tancoffeeindia.com/menu-files/m12.jpg', alt: 'Menu Page 11 - Pizza' },
{ src: 'https://tancoffeeindia.com/menu-files/m13.jpg', alt: 'Menu Page 12 - Pasta' },
{ src: 'https://tancoffeeindia.com/menu-files/m14.jpg', alt: 'Menu Page 13 - Salads' },
{ src: 'https://tancoffeeindia.com/menu-files/m15.jpg', alt: 'Menu Page 14 - Desserts' },
{ src: 'https://tancoffeeindia.com/menu-files/m16.jpg', alt: 'Menu Page 15 - Specials' },
{ src: 'https://tancoffeeindia.com/menu-files/m17.jpg', alt: 'Menu Page 16 - More Items' }];


export default function MenuPage() {
  return (
    <div className="font-barlow bg-[#F5EDDA] max-w-[100vw]">
      <Navigation />
      <div className="min-h-[90vh] max-w-[100vw]">
        <div className="menu-scroll" style={{ maxHeight: '90vh', marginTop: '20px', overflowY: 'scroll', padding: '1rem' }}>
          {menuPages?.map((page, idx) =>
          <img
            key={idx}
            src={page?.src}
            alt={page?.alt}
            loading="lazy"
            style={{
              objectFit: 'contain',
              width: '100%',
              objectPosition: 'center center',
              marginBottom: '1.5rem'
            }} />

          )}
        </div>
      </div>
      <Footer />
    </div>);

}