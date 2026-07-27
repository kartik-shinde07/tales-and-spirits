import React from 'react';

export default function TermsPage() {
  return (
    <div className="font-barlow bg-[#faf7f2] min-h-screen flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-[#AD632E] mb-6">Terms &amp; Conditions</h1>
        <div className="h-1 w-16 bg-[#AD632E] mx-auto mb-8 rounded-full"></div>
        <p className="text-gray-600 leading-relaxed">
          These Terms &amp; Conditions govern your use of TAN COFFEE services and outlets operated by Jazz &amp; Blues Hospitality LLP.
        </p>
        <p className="text-gray-600 leading-relaxed mt-4">
          By visiting any of our brew stations or using our website, you agree to these terms. For any queries, please contact us at contact@tancoffeeindia.com
        </p>
        <a href="/" className="inline-block mt-8 bg-gradient-to-br from-[#AD632E] to-[#A4713B] text-[#F2DCB4] px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity">
          Back to Home
        </a>
      </div>
    </div>
  );
}
