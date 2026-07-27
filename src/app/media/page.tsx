import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function MediaPage() {
  return (
    <div className="font-barlow bg-[#F5EDDA] max-w-[100vw]">
      <Navigation />
      <div className="min-h-[90vh] max-w-[100vw]">
        <div className="bg-transparent py-10 px-4">
          <div className="container mx-auto max-w-6xl">
            <h1 className="text-4xl font-bold text-center text-[#3FBFBF] mb-8">Media</h1>
            <div className="w-full bg-gradient-to-b from-[#FAF6EC] to-[#EDE5D0] flex flex-col items-center px-4 py-8 pb-12">
              <div className="w-full max-w-4xl">
                <iframe
                  className="instagram-media w-full"
                  src="https://www.instagram.com/tancoffeeindia/embed/?cr=1&v=14"
                  allowTransparency={true}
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
                    padding: '0px',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
