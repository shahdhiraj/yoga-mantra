import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function BookingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useGSAP(() => {
    // Hero Animations
    gsap.fromTo(
      ".booking-hero-content",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.2 }
    );

    // Form entrance
    gsap.fromTo(
      formRef.current,
      { opacity: 0, x: 40 },
      { opacity: 1, x: 0, duration: 1, ease: "power3.out", delay: 0.4 }
    );
  }, { scope: heroRef });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, send data to backend here
  };

  return (
    <div className="min-h-screen bg-[#f7f4ef] pt-[15vh]">
      <div ref={heroRef} className="max-w-6xl mx-auto px-6 lg:px-8 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left Column: Context / Details */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="booking-hero-content" style={{ opacity: 0 }}>
            <span className="inline-block text-[#619db0] font-['Inter',sans-serif] text-sm tracking-[0.12em] uppercase mb-4">
              Reserve Your Mat
            </span>
            <h1 className="font-['Instrument_Serif',serif] text-[48px] md:text-[64px] leading-[1.05] tracking-[-1px] text-[#0f4e28] mb-6">
              Step away from the noise.
            </h1>
            <p className="font-['Inter',sans-serif] text-[16px] leading-[1.65] text-[#3a5240] mb-10 max-w-[460px]">
              You are taking the first step towards deep rest and conscious movement. 
              Fill out the details below to reserve your space in our upcoming retreat sessions.
            </p>
            
            <div className="bg-white/50 border border-[rgba(15,78,40,0.08)] rounded-2xl p-6">
              <h3 className="font-['Instrument_Serif',serif] text-[22px] text-[#0f4e28] mb-3">
                What's Included
              </h3>
              <ul className="space-y-3 font-['Inter',sans-serif] text-[14px] text-[#5a6b5e]">
                <li className="flex items-start gap-2">
                  <span className="text-[#8cc5a8]">✓</span> All daily yoga & meditation sessions
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8cc5a8]">✓</span> 3 Ayurvedic farm-to-table meals daily
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8cc5a8]">✓</span> Access to cold plunge & sauna facilities
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8cc5a8]">✓</span> Premium sustainable Manduka mats & props
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column: The Form */}
        <div className="lg:col-span-7">
          <div ref={formRef} className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-[rgba(15,78,40,0.06)]" style={{ opacity: 0 }}>
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-[#f0f7f3] rounded-full flex items-center justify-center mb-6">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0f4e28" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <h2 className="font-['Instrument_Serif',serif] text-[36px] text-[#0f4e28] mb-3">
                  Booking Confirmed
                </h2>
                <p className="font-['Inter',sans-serif] text-[16px] text-[#5a6b5e] max-w-[320px] mb-8">
                  Your mat is officially reserved. We've sent a detailed itinerary and packing list to your email.
                </p>
                <button 
                  onClick={() => window.location.href = '/'}
                  className="bg-[#0f4e28] text-white font-['Inter',sans-serif] text-[15px] px-8 py-3.5 rounded-[12px] hover:opacity-90 transition-opacity"
                >
                  Return to Home
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <h2 className="font-['Instrument_Serif',serif] text-[32px] text-[#0f4e28] mb-2 border-b border-[rgba(15,78,40,0.08)] pb-6">
                  Guest Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="font-['Inter',sans-serif] text-[13px] font-medium text-[#0f4e28]">First Name</label>
                    <input required type="text" className="bg-[#fcfbf9] border border-[rgba(15,78,40,0.15)] rounded-xl px-4 py-3 focus:outline-none focus:border-[#0f4e28] transition-colors" placeholder="Jane" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-['Inter',sans-serif] text-[13px] font-medium text-[#0f4e28]">Last Name</label>
                    <input required type="text" className="bg-[#fcfbf9] border border-[rgba(15,78,40,0.15)] rounded-xl px-4 py-3 focus:outline-none focus:border-[#0f4e28] transition-colors" placeholder="Doe" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-['Inter',sans-serif] text-[13px] font-medium text-[#0f4e28]">Email Address</label>
                  <input required type="email" className="bg-[#fcfbf9] border border-[rgba(15,78,40,0.15)] rounded-xl px-4 py-3 focus:outline-none focus:border-[#0f4e28] transition-colors" placeholder="jane@example.com" />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-['Inter',sans-serif] text-[13px] font-medium text-[#0f4e28]">Select Retreat Date</label>
                  <select required className="bg-[#fcfbf9] border border-[rgba(15,78,40,0.15)] rounded-xl px-4 py-3 focus:outline-none focus:border-[#0f4e28] transition-colors appearance-none font-['Inter',sans-serif] text-[15px] text-[#1a2e1f]">
                    <option value="">Choose a date...</option>
                    <option value="oct">October 12 - 18, 2026 (Autumn Reset)</option>
                    <option value="nov">November 5 - 11, 2026 (Deep Winter Yin)</option>
                    <option value="dec">December 1 - 7, 2026 (End of Year Transition)</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-['Inter',sans-serif] text-[13px] font-medium text-[#0f4e28]">Any Dietary Requirements? (Optional)</label>
                  <textarea rows={3} className="bg-[#fcfbf9] border border-[rgba(15,78,40,0.15)] rounded-xl px-4 py-3 focus:outline-none focus:border-[#0f4e28] transition-colors resize-none" placeholder="e.g. Vegan, Gluten-free..."></textarea>
                </div>

                <div className="pt-4 border-t border-[rgba(15,78,40,0.08)] mt-2">
                  <button type="submit" className="w-full bg-[#0f4e28] text-white font-['Inter',sans-serif] text-[16px] font-medium rounded-[15px] px-8 py-4 shadow-[inset_0px_4px_4px_0px_rgba(255,255,255,0.25)] hover:opacity-90 hover:scale-[1.01] transition-all duration-300">
                    Complete Booking
                  </button>
                  <p className="font-['Inter',sans-serif] text-[12px] text-center text-[#8cc5a8] mt-4">
                    Secure payment processed via Stripe. Cancel up to 14 days before for a full refund.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
