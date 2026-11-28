import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Star, ShieldCheck, TrendingUp, CheckCircle2 } from 'lucide-react';

interface WalletServiceUIProps {
  data: any;
}

export default function WalletServiceUI({ data }: WalletServiceUIProps) {
  const whatsappMessage = `Hi AmazonFast, I need help with ${data.title}`;
  const priceMatch = data.tagline.match(/\(\$([0-9,]+)\)/);
  const price = priceMatch ? priceMatch[1] : null;

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white font-sans selection:bg-[#ff6b35]/30 overflow-x-hidden relative">
      {/* FIRST HERO SECTION WITH BANK ACCOUNT 3D BACKGROUND IMAGE */}
      <section className="relative w-full min-h-[auto] sm:min-h-[94vh] flex flex-col justify-between pt-20 sm:pt-28 pb-10 sm:pb-16 overflow-hidden border-b border-white/10 bg-[#040201]">
        
        {/* Top Breadcrumb */}
        <div className="max-w-[1300px] w-full mx-auto px-4 sm:px-8 relative z-10 mb-2 sm:mb-0">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-widest text-white/70 bg-black/50 backdrop-blur-md px-3 sm:px-3.5 py-1.5 rounded-full border border-white/10">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white transition">Services</Link>
            <span>/</span>
            <span className="text-[#ff6b35] font-semibold">Bank Account Creation</span>
          </div>
        </div>

        {/* 3D Visual: Dedicated showcase on mobile (complete BANK ACCOUNT 3D art visible), full-bleed background on desktop */}
        <div className="relative sm:absolute inset-x-0 top-0 sm:top-14 sm:bottom-0 z-0 w-full h-[220px] xs:h-[260px] sm:h-auto my-2 sm:my-0">
          <Image
            src="/bank-account-bg.jpg"
            alt="Bank & Digital Wallet Setup"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-contain sm:object-cover object-center sm:object-top"
          />
          {/* Smooth blend */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#040201]/40 via-transparent to-[#040201] sm:from-[#040201]/60 sm:via-transparent sm:to-[#0a0a0a]" />
        </div>

        {/* Bottom Left & Right Text (Responsive stack on mobile, side-by-side on desktop) */}
        <div className="max-w-[1300px] w-full mx-auto px-4 sm:px-8 relative z-10 mt-4 sm:mt-auto pt-2 sm:pt-40 md:pt-56">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
            
            {/* Left Side: Badge + Heading */}
            <div className="max-w-xl space-y-3 sm:space-y-3.5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff6b35]/15 border border-[#ff6b35]/35 text-[#ff6b35] text-[11px] sm:text-xs font-semibold">
                <ShieldCheck size={14} className="shrink-0" />
                <span>Verified Amazon Payout & Business Banking</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                Global Bank & Digital Wallet <br className="hidden xs:inline" />
                <span className="text-[#ff6b35]">Setup for Amazon Sellers</span>
              </h1>
            </div>

            {/* Right Side: Easy Wording + CTA Buttons */}
            <div className="max-w-md space-y-4 text-left md:text-right flex flex-col items-start md:items-end">
              <p className="text-white/85 text-xs sm:text-base leading-relaxed drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]">
                We set up and verify your Payoneer and business banking account with matching documents so you can receive your Amazon payouts safely with low fees.
              </p>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <Link 
                  href={`https://wa.me/923142573033?text=${encodeURIComponent(whatsappMessage)}`} 
                  target="_blank"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#ff6b35] hover:bg-[#e55a2b] text-white rounded-full font-bold text-sm transition-all shadow-lg shadow-[#ff6b35]/30 hover:scale-105"
                >
                  <span>Get Started on WhatsApp</span>
                  <ArrowUpRight size={16} />
                </Link>
                <Link
                  href="#pricing"
                  className="w-full sm:w-auto text-center px-5 py-3.5 rounded-full bg-black/55 backdrop-blur-md hover:bg-white/10 text-white font-semibold text-xs sm:text-sm border border-white/15 transition-colors"
                >
                  View All Benefits
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Marquee Ticker Section */}
      <div className="w-full bg-[#ff6b35] py-3.5 sm:py-4 overflow-hidden flex whitespace-nowrap">
        <div className="animate-[marquee_20s_linear_infinite] flex items-center gap-6 sm:gap-8">
          {[...data.benefits, ...data.benefits].map((benefit: string, i: number) => (
            <React.Fragment key={i}>
              <Star size={18} className="text-black fill-black shrink-0" />
              <span className="text-black font-extrabold text-base sm:text-xl uppercase tracking-wider">{benefit}</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* About Section */}
      <div className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 max-w-[1400px] mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex gap-1">
              <div className="w-3 h-5 bg-[#ff6b35] rounded-full"></div>
              <div className="w-3 h-5 bg-[#ff6b35]/50 rounded-full"></div>
            </div>
            <span className="text-[#ff6b35] font-bold tracking-widest uppercase text-xs sm:text-sm">Why Choose Us</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Flawless Payoneer Account <br/> Opening &amp; Verification
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-center">
          {/* Left: Single Large Image (Decorated) */}
          <div className="w-full md:w-1/2 flex items-center justify-center relative py-12 sm:py-16 md:py-10 px-2 sm:px-0">
            
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] sm:w-[300px] h-[240px] sm:h-[300px] bg-[#ff6b35]/30 blur-[100px] rounded-full z-0"></div>
            
            <div className="relative w-full max-w-[320px] sm:max-w-[420px] md:max-w-[450px] z-10 mx-auto">
              <div className="transform rotate-0 sm:-rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-700 relative">
                <Image 
                  src="/payoneer-card.webp" 
                  alt="Payoneer Card" 
                  width={800}
                  height={500}
                  className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(255,107,53,0.4)]" 
                />
              </div>
            </div>

            {/* Floating Badge 1: Secure */}
            <div className="absolute -top-3 sm:top-[6%] md:top-[12%] left-0 sm:left-[4%] bg-[#111]/90 backdrop-blur-md border border-white/10 rounded-xl sm:rounded-2xl p-2.5 sm:p-4 shadow-2xl flex items-center gap-2.5 sm:gap-3 animate-[bounce_4s_infinite] z-20 scale-90 sm:scale-100 origin-top-left">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#ff6b35]/20 flex items-center justify-center shrink-0">
                <ShieldCheck className="text-[#ff6b35] w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <p className="text-white text-xs sm:text-sm font-bold whitespace-nowrap">100% Secure</p>
                <p className="text-white/50 text-[10px] sm:text-xs whitespace-nowrap">Bank-grade</p>
              </div>
            </div>

            {/* Floating Badge 2: Verified */}
            <div className="absolute -bottom-3 sm:bottom-[6%] md:bottom-[8%] right-0 sm:right-auto sm:left-[8%] bg-[#111]/90 backdrop-blur-md border border-white/10 rounded-xl sm:rounded-2xl p-2.5 sm:p-4 shadow-2xl flex items-center gap-2.5 sm:gap-3 animate-[bounce_5s_infinite_reverse] z-20 scale-90 sm:scale-100 origin-bottom-right sm:origin-bottom-left">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-green-500/20 flex items-center justify-center relative shrink-0">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 rounded-full absolute"></div>
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 rounded-full absolute animate-ping"></div>
              </div>
              <div>
                <p className="text-white text-xs sm:text-sm font-bold whitespace-nowrap">Verified</p>
                <p className="text-white/50 text-[10px] sm:text-xs whitespace-nowrap">Active Account</p>
              </div>
            </div>

            {/* Circular Arrow badge */}
            <div className="hidden sm:flex absolute top-1/2 -right-4 md:-right-8 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-[#111] border border-[#ff6b35]/30 rounded-full items-center justify-center shadow-[0_10px_30px_rgba(255,107,53,0.2)] z-20 hover:scale-110 transition-transform cursor-pointer">
              <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 border border-dashed border-[#ff6b35]/50 rounded-full flex items-center justify-center">
                <ArrowRight className="text-[#ff6b35] w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
              </div>
            </div>
          </div>

          {/* Right: Text and Progress Bars */}
          <div className="w-full md:w-1/2 flex flex-col">
            <p className="text-white/60 text-lg leading-relaxed mb-10">
              Opening a Payoneer account incorrectly is the #1 reason for frozen Amazon funds. We meticulously verify your LLC details, IDs, and utility bills before applying. Our expert setup guarantees instant approval, unlocks multi-currency receiving accounts, and ensures you get the absolute lowest conversion fees.
            </p>

            <div className="flex flex-col gap-8 mb-10">
              {/* Progress 1 */}
              <div>
                <div className="flex justify-between text-sm font-bold text-white mb-3">
                  <span>Application Success Rate</span>
                  <span>99%</span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full relative">
                  <div className="absolute top-0 left-0 h-full bg-[#ff6b35] rounded-full w-[99%]"></div>
                  <div className="absolute top-1/2 right-[1%] -translate-y-1/2 w-4 h-4 bg-white border-2 border-[#ff6b35] rounded-full"></div>
                </div>
              </div>
              {/* Progress 2 */}
              <div>
                <div className="flex justify-between text-sm font-bold text-white mb-3">
                  <span>Setup Speed & Efficiency</span>
                  <span>95%</span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full relative">
                  <div className="absolute top-0 left-0 h-full bg-[#ff6b35] rounded-full w-[95%]"></div>
                  <div className="absolute top-1/2 right-[5%] -translate-y-1/2 w-4 h-4 bg-white border-2 border-[#ff6b35] rounded-full"></div>
                </div>
              </div>
              {/* Progress 3 */}
              <div>
                <div className="flex justify-between text-sm font-bold text-white mb-3">
                  <span>Fee Optimization & Savings</span>
                  <span>100%</span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full relative">
                  <div className="absolute top-0 left-0 h-full bg-[#ff6b35] rounded-full w-full"></div>
                  <div className="absolute top-1/2 right-0 -translate-y-1/2 w-4 h-4 bg-white border-2 border-[#ff6b35] rounded-full"></div>
                </div>
              </div>
            </div>

            <div>
              <Link 
                href={`https://wa.me/923142573033?text=${encodeURIComponent(whatsappMessage)}`} 
                target="_blank"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#111] border border-white/10 hover:bg-[#222] text-white rounded-full font-bold text-sm transition-all"
              >
                About Us <ArrowRight size={18} className="text-[#ff6b35]" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="border-y border-white/10 py-10 sm:py-12 bg-white/5 relative z-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          <div className="flex flex-col items-center justify-center text-center px-2 sm:px-4 pt-4 sm:pt-0">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-2 flex items-center gap-1.5 sm:gap-2">
              450+ <div className="flex gap-1"><div className="w-1.5 sm:w-2 h-3.5 sm:h-4 bg-[#ff6b35] rounded-full"></div><div className="w-1.5 sm:w-2 h-3.5 sm:h-4 bg-[#ff6b35]/50 rounded-full"></div></div>
            </h3>
            <p className="text-white/50 text-xs sm:text-sm font-medium">Successful Setups</p>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-2 sm:px-4 pt-4 sm:pt-0">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-2 flex items-center gap-1.5 sm:gap-2">
              99% <div className="flex gap-1"><div className="w-1.5 sm:w-2 h-3.5 sm:h-4 bg-[#ff6b35] rounded-full"></div><div className="w-1.5 sm:w-2 h-3.5 sm:h-4 bg-[#ff6b35]/50 rounded-full"></div></div>
            </h3>
            <p className="text-white/50 text-xs sm:text-sm font-medium">Approval Rate</p>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-2 sm:px-4 pt-4 sm:pt-0">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-2 flex items-center gap-1.5 sm:gap-2">
              10+ <div className="flex gap-1"><div className="w-1.5 sm:w-2 h-3.5 sm:h-4 bg-[#ff6b35] rounded-full"></div><div className="w-1.5 sm:w-2 h-3.5 sm:h-4 bg-[#ff6b35]/50 rounded-full"></div></div>
            </h3>
            <p className="text-white/50 text-xs sm:text-sm font-medium">Supported Currencies</p>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-2 sm:px-4 pt-4 sm:pt-0">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-2 flex items-center gap-1.5 sm:gap-2">
              24-48h <div className="flex gap-1"><div className="w-1.5 sm:w-2 h-3.5 sm:h-4 bg-[#ff6b35] rounded-full"></div><div className="w-1.5 sm:w-2 h-3.5 sm:h-4 bg-[#ff6b35]/50 rounded-full"></div></div>
            </h3>
            <p className="text-white/50 text-xs sm:text-sm font-medium">Setup Time</p>
          </div>
        </div>
      </div>

      {/* Pricing Section (The $100 Card) */}
      {price && (
        <div id="pricing" className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 py-20 sm:py-32 border-t border-white/5 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 sm:gap-16">
            
            {/* Left Side Text & Guarantees */}
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                Ready to Scale Your <br/> <span className="text-[#ff6b35]">Global Business?</span>
              </h2>
              <p className="text-white/60 text-base sm:text-lg mb-8 sm:mb-12 max-w-lg">
                Don't let payment barriers hold you back. Let our experts handle the complex verification process and get your Payoneer account fully operational.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-[#111] border border-white/5 p-5 sm:p-6 rounded-2xl flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#ff6b35]/10 flex items-center justify-center">
                    <ShieldCheck className="text-[#ff6b35]" size={20} />
                  </div>
                  <h4 className="text-white font-bold">100% Verified</h4>
                  <p className="text-xs sm:text-sm text-white/50">Accounts fully verified for Amazon Seller Central.</p>
                </div>
                <div className="bg-[#111] border border-white/5 p-5 sm:p-6 rounded-2xl flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#ff6b35]/10 flex items-center justify-center">
                    <TrendingUp className="text-[#ff6b35]" size={20} />
                  </div>
                  <h4 className="text-white font-bold">Fast Delivery</h4>
                  <p className="text-xs sm:text-sm text-white/50">Get everything set up and ready to use in days, not weeks.</p>
                </div>
              </div>
            </div>

            {/* Right Side Pricing Card */}
            <div className="w-full lg:w-[450px]">
              <div className="relative">
                {/* Glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-[#ff6b35]/50 to-[#ff6b35]/10 blur-2xl opacity-50 rounded-[2rem] sm:rounded-[2.5rem] pointer-events-none"></div>
                
                <div className="bg-[#111111] rounded-[2rem] sm:rounded-[2.5rem] border border-white/10 shadow-2xl flex flex-col overflow-hidden relative z-10">
                  {/* Top Badge Area */}
                  <div className="bg-gradient-to-r from-[#ff6b35]/20 to-[#ff6b35]/5 py-3 flex items-center justify-center gap-1.5 border-b border-[#ff6b35]/20">
                    <span className="text-[#ff6b35] text-xs font-bold tracking-widest uppercase">E-Commerce Favorite</span>
                  </div>

                  {/* Inner Content */}
                  <div className="p-6 sm:p-10 flex flex-col">
                    
                    <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4">Professional Setup</h3>
                    
                    <p className="text-white/50 text-sm leading-relaxed mb-6 sm:mb-8">
                      Perfect for sellers that need speed, structure, and a premium setup for success.
                    </p>
                    
                    <Link 
                      href={`https://wa.me/923142573033?text=${encodeURIComponent(whatsappMessage)}`} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-full py-4 bg-[#ff6b35] hover:bg-[#e55a2b] text-white rounded-full font-bold text-sm sm:text-base transition-all shadow-[0_5px_15px_rgba(255,107,53,0.2)] hover:shadow-[0_10px_30px_rgba(255,107,53,0.4)] flex items-center justify-center gap-2 mb-8 relative overflow-hidden group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                      Get Started on WhatsApp
                    </Link>

                    <div className="flex flex-col gap-3.5 sm:gap-4">
                      {data?.benefits?.map((benefit: string, idx: number) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="text-[#ff6b35] shrink-0 mt-0.5" size={18} />
                          <span className="text-white/80 text-xs sm:text-sm font-medium">{benefit}</span>
                        </div>
                      ))}
                    </div>

                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Add Marquee animation style */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}} />
    </div>
  );
}
