'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="font-barlow bg-[#F5EDDA] max-w-[100vw]">
      <Navigation />
      <div className="min-h-[90vh] max-w-[100vw]">
        <div className="bg-transparent py-10 px-4">
          <div className="container mx-auto max-w-6xl">
            <h1 className="text-4xl font-bold text-center text-[#3FBFBF] mb-8">Contact Us</h1>
            <div className="flex flex-col lg:flex-row gap-12">
              {/* Contact Form */}
              <div className="lg:w-1/2">
                <div className="bg-[#FAF6EC] shadow-lg rounded-lg p-8">
                  <h2 className="text-2xl font-semibold text-[#3FBFBF] mb-4">Get in Touch</h2>
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 gap-4">
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="p-3 border bg-transparent border-[#D9D2C1] rounded-lg w-full placeholder-[#6B6B63] focus:outline-none focus:ring-2 focus:ring-[#3FBFBF]"
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="p-3 border bg-transparent border-[#D9D2C1] rounded-lg w-full placeholder-[#6B6B63] focus:outline-none focus:ring-2 focus:ring-[#3FBFBF]"
                      />
                      <input
                        type="tel"
                        name="contact"
                        placeholder="Contact Number"
                        value={formData.contact}
                        onChange={handleChange}
                        className="p-3 border bg-transparent border-[#D9D2C1] rounded-lg w-full placeholder-[#6B6B63] focus:outline-none focus:ring-2 focus:ring-[#3FBFBF]"
                      />
                      <input
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="p-3 border bg-transparent border-[#D9D2C1] rounded-lg w-full placeholder-[#6B6B63] focus:outline-none focus:ring-2 focus:ring-[#3FBFBF]"
                      />
                      <textarea
                        name="message"
                        placeholder="Your Message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="p-3 border bg-transparent border-[#D9D2C1] rounded-lg w-full placeholder-[#6B6B63] focus:outline-none focus:ring-2 focus:ring-[#3FBFBF] resize-none"
                      />
                      <button
                        type="submit"
                        className="bg-gradient-to-br from-[#3FBFBF] to-[#2EA8A8] text-white p-4 rounded-lg w-full hover:opacity-90 transition-opacity font-semibold"
                      >
                        Send Message
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Contact Info */}
              <div className="lg:w-1/2 w-full">
                <div className="bg-[#FAF6EC] shadow-lg rounded-xl p-6 sm:p-7">
                  <div className="mb-3 border-b border-[#E8E2D4] pb-4">
                    <h1 className="text-2xl sm:text-3xl font-bold text-[#3FBFBF] tracking-wide">TALES & SPIRITS</h1>
                    <p className="text-xs sm:text-sm text-[#2EA8A8] mt-1">A unit of Jazz &amp; Blues Hospitality LLP</p>
                  </div>
                  <h2 className="text-lg sm:text-2xl font-semibold text-[#3FBFBF] mb-5">Contact Information</h2>
                  <div className="space-y-4">
                    <div className="flex items-start sm:items-center gap-4">
                      <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-[#3FBFBF] text-lg sm:text-2xl shrink-0" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z" />
                      </svg>
                      <span className="text-[#2EA8A8] text-base sm:text-xl leading-relaxed tracking-wider">+91-9971720614</span>
                    </div>
                    <div className="flex items-start sm:items-center gap-4">
                      <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="text-[#3FBFBF] text-xl sm:text-xl shrink-0" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <path d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z" />
                      </svg>
                      <a href="mailto:contact@talesnspirits.com" className="text-[#2EA8A8] text-base sm:text-xl hover:underline break-all">
                        contact@talesnspirits.com
                      </a>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#3FBFBF] mb-4">Our Offices</h3>
                      <div className="space-y-3">
                        <div className="border border-[#E8E2D4] rounded-lg p-4">
                          <p className="font-semibold text-[#3FBFBF] mb-2">India</p>
                          <p className="text-[#2EA8A8] text-sm md:text-[0.95rem] leading-relaxed">
                            Shop No 8 and 9, Surya Mansion, 1, Chaudhary Dilip Singh Marg, Hauz Khas, New Delhi, 110016
                          </p>
                        </div>
                        <div className="border border-[#E8E2D4] rounded-lg p-4">
                          <p className="font-semibold text-[#3FBFBF] mb-2">Dubai (UAE)</p>
                          <p className="text-[#2EA8A8] text-sm md:text-[0.95rem] leading-relaxed">
                            <span className="font-medium">JAZZ &amp; BLUES GLOBAL F2Z LLC</span><br />
                            Office No: CWS-1V-225576<br />
                            26th Floor, Amber Gem Tower<br />
                            Sheikh Khalifa Street, Ajman, UAE
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Section */}
            <div className="bg-[#FAF6EC] rounded-xl shadow-lg mt-6 p-5 sm:p-6 border border-[#E8E2D4]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg sm:text-xl font-semibold text-[#3FBFBF]">Our Location</h3>
                <span className="text-xs sm:text-sm text-[#2EA8A8]">New Delhi, India</span>
              </div>
              <div className="relative w-full h-[300px] sm:h-[400px] rounded-lg overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none z-10"></div>
                <iframe
                  title="Tales & Spirits Location"
                  className="w-full h-full border-0 rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.847286546609!2d77.2045074!3d28.5505264!2m3!1f0!2f0!2f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce36d29b7767b%3A0xcb1f60e473a3a07d!2sTan%20Coffee!5e0!3m2!1sen!2sin!4v1694172900000!5m2!1sen!2sin"
                />
              </div>
              <div className="mt-4 flex justify-end">
                <a
                  href="https://www.google.com/maps?q=Tales+and+Spirits+Pune"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#3FBFBF] hover:underline"
                >
                  View on Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
