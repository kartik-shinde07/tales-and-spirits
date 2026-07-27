import React from 'react';

export default function TermsPage() {
  return (
    <div className="font-barlow bg-[#F5EDDA] min-h-screen flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-[#3FBFBF] mb-6">Terms &amp; Conditions</h1>
        <div className="h-1 w-16 bg-[#3FBFBF] mx-auto mb-8 rounded-full"></div>
        <p className="text-[#3D3D38] leading-relaxed">
          These Terms &amp; Conditions govern your use of TALES & SPIRITS services and outlets operated by Jazz &amp; Blues Hospitality LLP.
        </p>
        <p className="text-[#3D3D38] leading-relaxed mt-4">
          By visiting any of our brew stations or using our website, you agree to these terms. For any queries, please contact us at contact@tancoffeeindia.com
        </p>
        <a href="/" className="inline-block mt-8 bg-gradient-to-br from-[#3FBFBF] to-[#2EA8A8] text-[#F5EDDA] px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity">
          Back to Home
        </a>
      </div>
    </div>
  );
}
