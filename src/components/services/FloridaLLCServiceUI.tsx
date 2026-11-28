"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowUpRight, 
  Check, 
  Sun, 
  Building2, 
  ChevronDown
} from "lucide-react";

interface FloridaLLCServiceUIProps {
  data: any;
}

export default function FloridaLLCServiceUI({ data }: FloridaLLCServiceUIProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const whatsappMessage = "Hi AmazonFast, I want to form my Florida LLC. Please guide me through the registration.";

  const floridaBenefits = [
    {
      title: "Zero Personal State Income Tax",
      desc: "Florida's state constitution strictly bans personal state income tax, making it a financial haven for digital and Amazon sellers.",
      tag: "0% Income Tax"
    },
    {
      title: "Premier East Coast Logistics Hub",
      desc: "Home to PortMiami, Port Everglades, and massive Amazon fulfillment centers, streamlining international freight imports.",
      tag: "Amazon FBA Prime"
    },
    {
      title: "Sunbiz Instant Electronic Filing",
      desc: "Direct integration with the Florida Division of Corporations (Sunbiz) for reliable, clean document issuance.",
      tag: "Direct Sunbiz"
    },
    {
      title: "Strong Commercial Banking Prestige",
      desc: "Florida companies are widely recognized and instantly approved by US physical banks and fintech leaders.",
      tag: "Top Bank Trust"
    }
  ];

  const complianceTimeline = [
    {
      step: "01",
      title: "Name Reservation & Sunbiz Filing",
      time: "Day 1 – 2",
      desc: "We verify your company name and file Articles of Organization directly through Florida Sunbiz."
    },
    {
      step: "02",
      title: "Official State Approval",
      time: "Day 3 – 5",
      desc: "Receive your stamped certificate and official Charter Document from the State of Florida."
    },
    {
      step: "03",
      title: "IRS EIN & BOI FinCEN Submission",
      time: "Day 6 – 14",
      desc: "We assign your Federal Employer Identification Number (EIN) and submit mandatory BOI compliance."
    },
    {
      step: "04",
      title: "Bank & Amazon Store Onboarding",
      time: "Day 15+",
      desc: "Open your US business bank account (Mercury / Relay / Wise) and initiate Amazon Seller Central."
    }
  ];

  const packageItems = [
    "Florida Division of Corporations Filing Fee (Included)",
    "Florida Registered Agent Service (1 Full Year)",
    "Commercial Street Address in Florida with Mail Forwarding",
    "Federal EIN (Tax ID) from IRS for Non-Residents",
    "Custom Florida LLC Operating Agreement & Banking Resolutions",
    "Mandatory FinCEN BOI (Beneficial Ownership) Filing",
    "US Business Bank Account Setup Guidance (Mercury / Relay / Stripe)",
    "Florida Resale Certificate / Sales Tax Guidance",
    "Official Certificate of Status / Charter Document",
    "1-on-1 Dedicated Support on WhatsApp"
  ];

  const faqs = [
    {
      q: "Why choose Florida over other states for my Amazon business?",
      a: "Florida is the #1 logistics gateway for e-commerce with world-class ports, massive Amazon warehouse infrastructure, zero personal income tax, and high commercial credibility with US banks."
    },
    {
      q: "Is the Florida state filing fee included in this package?",
      a: "Yes! The package is 100% all-inclusive. It covers the Florida state fee, 1 year of registered agent, commercial address, EIN, BOI compliance, and bank account setup support."
    },
    {
      q: "What are Florida's annual ongoing requirements?",
      a: "Florida requires an Annual Report filed with Sunbiz between January 1st and May 1st each year. We alert you and assist you with every deadline."
    },
    {
      q: "Can I form a Florida LLC without visiting the USA?",
      a: "Yes, 100% remotely. No US visa, physical travel, or SSN is needed. Everything is handled digitally."
    }
  ];

  return (
    <div className="bg-[#0a0400] min-h-screen text-white font-sans selection:bg-[#ff6b35]/30 overflow-x-hidden pb-24 border-t border-white/5">
      
      {/* FIRST HERO SECTION WITH FLORIDA LLC STUDIO LAPTOP BACKGROUND */}
      <section className="relative w-full min-h-[auto] sm:min-h-[94vh] flex flex-col justify-between pt-20 sm:pt-28 pb-10 sm:pb-16 overflow-hidden border-b border-white/10 bg-[#040201]">
        
        {/* Top Breadcrumb */}
        <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-8 relative z-10 mb-2 sm:mb-0">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-widest text-white/75 bg-black/50 backdrop-blur-md px-3 sm:px-3.5 py-1.5 rounded-full border border-white/10">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link href="/services/llc-formation" className="hover:text-[#ff6b35] transition">LLC Formation</Link>
            <span>/</span>
            <span className="text-[#ff6b35] font-semibold">Florida LLC</span>
          </div>
        </div>

        {/* 3D Visual: Dedicated showcase on mobile (complete laptop mockup visible), full-bleed background on desktop */}
        <div className="relative sm:absolute inset-x-0 top-0 sm:top-12 sm:bottom-0 z-0 w-full h-[220px] xs:h-[260px] sm:h-auto my-2 sm:my-0">
          <Image
            src="/florida-llc-laptop.jpg"
            alt="Florida LLC Formation"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-contain sm:object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#040201]/40 via-transparent to-[#040201] sm:from-black/35 sm:via-transparent sm:to-[#0a0400]" />
        </div>

        {/* Bottom Left & Right Text (Responsive stack on mobile, side-by-side on desktop) */}
        <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-8 relative z-10 mt-4 sm:mt-auto pt-2 sm:pt-40 md:pt-56">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
            
            {/* Left Side: Badge + Heading */}
            <div className="max-w-xl space-y-3 sm:space-y-3.5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-[#ff6b35]/40 text-[#ff6b35] text-[11px] sm:text-xs font-semibold">
                <Sun className="w-3.5 h-3.5 text-[#ff6b35]" />
                <span>East Coast E-Commerce & Amazon FBA Hub</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                Florida LLC <br className="hidden xs:inline" />
                <span className="text-[#ff6b35]">Formation Service</span>
              </h1>
            </div>

            {/* Right Side: Easy Wording + CTA Button */}
            <div className="max-w-md space-y-4 text-left md:text-right flex flex-col items-start md:items-end">
              <p className="text-white/90 text-sm sm:text-base leading-relaxed drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]">
                Launch your Florida LLC with direct Sunbiz electronic filing, 0% personal state income tax, and prime East Coast Amazon FBA logistics access.
              </p>

              <Link
                href={`https://wa.me/923142573033?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#ff6b35] hover:bg-[#ea5c2b] text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-lg shadow-[#ff6b35]/30 transition hover:scale-105"
              >
                <span>Start Florida LLC</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 relative z-10 pt-16">
        <div className="pb-16">

          {/* Live Status Card */}
          <div className="max-w-xl mx-auto bg-[#120703]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
            <div className="flex items-center justify-between pb-5 border-b border-white/10 mb-6">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-[#ff6b35]" />
                <span className="font-bold text-white text-sm">Sunbiz Filing Station</span>
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#ff6b35] bg-[#ff6b35]/15 px-2.5 py-0.5 rounded-full border border-[#ff6b35]/30">
                Official Gateway
              </span>
            </div>

            <div className="space-y-4 text-sm mb-6">
              <div className="flex justify-between items-center text-white/80">
                <span>State Filing Speed</span>
                <span className="font-semibold text-white">3 – 5 Business Days</span>
              </div>
              <div className="flex justify-between items-center text-white/80">
                <span>Personal Income Tax</span>
                <span className="font-semibold text-emerald-400">0% (Constitutionally Exempt)</span>
              </div>
              <div className="flex justify-between items-center text-white/80">
                <span>Corporate Franchise Tax</span>
                <span className="font-semibold text-white">$0</span>
              </div>
              <div className="flex justify-between items-center text-white/80">
                <span>Turnkey Package</span>
                <span className="font-instrument italic font-bold text-[#ff6b35] text-xl">All-Inclusive</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-xs text-white/70 leading-relaxed">
              ⭐ Ideal for international sellers planning direct product container shipments to Florida ports and Amazon East Coast fulfillment centers.
            </div>
          </div>
        </div>

        {/* Section 1: Florida Core Advantages */}
        <div className="py-16 border-t border-white/10">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Why Form in Florida?</h2>
            <p className="text-white/60 text-sm">A strategic, high-growth environment for global e-commerce founders.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {floridaBenefits.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#120703]/90 border border-white/10 hover:border-[#ff6b35]/40 p-6 rounded-2xl transition-all shadow-md group"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#ff6b35] bg-[#ff6b35]/10 border border-[#ff6b35]/20 px-2.5 py-0.5 rounded-full inline-block mb-3">
                  {item.tag}
                </span>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Package Card */}
        <div className="py-16 border-t border-white/10">
          <div className="max-w-2xl mx-auto bg-gradient-to-b from-[#140702] to-[#0d0401] border-2 border-[#ff6b35]/40 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white">Full Florida LLC Package</h3>
                <span className="text-[#ff6b35] text-xs font-semibold">Includes State Filing Fee</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-instrument italic text-3xl sm:text-4xl font-extrabold text-white">Complete Package</span>
              </div>
            </div>

            <p className="text-white/70 text-sm leading-relaxed mb-8">
              Complete setup with Florida Department of State, IRS tax ID, physical address, and dedicated non-resident bank onboarding.
            </p>

            <div className="space-y-3 mb-8">
              {packageItems.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#ff6b35]/20 border border-[#ff6b35]/40 flex items-center justify-center text-[#ff6b35] shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-white/90 text-sm leading-snug">{item}</span>
                </div>
              ))}
            </div>

            <Link
              href={`https://wa.me/923142573033?text=${encodeURIComponent(whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 rounded-xl bg-[#ff6b35] hover:bg-[#ff824d] text-black font-bold text-base flex items-center justify-center gap-2 transition-all shadow-[0_5px_25px_rgba(255,107,53,0.35)] hover:scale-[1.02]"
            >
              Order Florida LLC on WhatsApp
              <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
            </Link>
          </div>
        </div>

        {/* Section 3: 4-Step Florida Formation Roadmap */}
        <div className="py-16 border-t border-white/10">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Formation Timeline</h2>
            <p className="text-white/60 text-sm">Clear, transparent step-by-step delivery from day one.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {complianceTimeline.map((step, idx) => (
              <div key={idx} className="bg-[#120703] border border-white/10 p-6 rounded-2xl">
                <span className="text-[#ff6b35] font-black text-2xl block mb-2">{step.step}</span>
                <span className="text-[11px] font-bold text-[#ff6b35] block mb-1 uppercase tracking-wider">{step.time}</span>
                <h4 className="font-bold text-white text-base mb-2">{step.title}</h4>
                <p className="text-white/60 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: FAQs */}
        <div className="py-12 border-t border-white/10">
          <div className="max-w-xl mx-auto text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Florida LLC FAQs</h2>
          </div>
          <div className="max-w-2xl mx-auto space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-[#120703] border border-white/10 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 text-white font-semibold text-sm hover:text-[#ff6b35] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-[#ff6b35] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-white/70 text-sm leading-relaxed border-t border-white/5 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
