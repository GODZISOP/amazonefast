"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowUpRight, 
  Check, 
  Star, 
  Building, 
  Truck, 
  Award, 
  ChevronDown,
  Banknote
} from "lucide-react";

interface TexasLLCServiceUIProps {
  data: any;
}

export default function TexasLLCServiceUI({ data }: TexasLLCServiceUIProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const whatsappMessage = "Hi AmazonFast, I want to form my Texas LLC. Please guide me through the registration.";

  const texasBento = [
    {
      icon: Banknote,
      title: "$2.47M Franchise Tax Exemption",
      desc: "In Texas, businesses earning under $2.47M gross annual revenue pay $0 in Texas Franchise Tax (No Tax Due Info Report only).",
      highlight: "$0 Tax Under $2.47M"
    },
    {
      icon: Truck,
      title: "Amazon FBA Mega Logistics Hub",
      desc: "Home to 25+ major Amazon Fulfillment Centers (Dallas-Fort Worth, Houston, Austin), maximizing FBA inbound inventory speeds.",
      highlight: "Central US Distribution"
    },
    {
      icon: Award,
      title: "Tier-1 Commercial Banking Trust",
      desc: "Texas entities carry tremendous corporate weight with major US physical banks like Chase, Bank of America, and digital lenders.",
      highlight: "Maximum Bank Approval"
    },
    {
      icon: Building,
      title: "Zero Personal State Income Tax",
      desc: "Texas is legally forbidden from levying personal state income tax, allowing foreign founders to maximize net retained earnings.",
      highlight: "0% Personal State Tax"
    }
  ];

  const packageItems = [
    "Texas Secretary of State Filing Fee (Included)",
    "Texas Registered Agent Service (1 Full Year)",
    "Commercial Street Address in Texas with Mail Scanning",
    "IRS Federal EIN (Employer Identification Number) for Non-Residents",
    "Custom Texas LLC Operating Agreement & Member Certificates",
    "Mandatory FinCEN BOI (Beneficial Ownership) Filing Included",
    "US Business Bank Account Support (Mercury / Relay / Wise / Chase)",
    "Texas Certificate of Formation & Stamped SOS Filing",
    "Dedicated AmazonFast Account Manager on WhatsApp"
  ];

  const faqs = [
    {
      q: "Is the Texas Secretary of State fee included in the package?",
      a: "Yes! The State of Texas statutory fee is 100% included in our turnkey package. There are no surprise extra costs."
    },
    {
      q: "What is the Texas Franchise Tax rule for non-residents?",
      a: "Texas does not have a personal income tax. For corporate franchise tax, any business with annual gross revenue under $2.47 Million pays ZERO tax. You simply file a standard 'No Tax Due Information Report'."
    },
    {
      q: "Why is Texas considered the best state for Amazon logistics?",
      a: "Texas sits geographically in the center of the US with massive Amazon fulfillment centers in Dallas, Fort Worth, and Houston, drastically cutting cross-country shipping transit times."
    },
    {
      q: "Can I form a Texas LLC without an SSN or US residency?",
      a: "Yes. 100% of our international founders form their Texas LLC without a US Social Security Number (SSN) or US residency. We guide you end-to-end."
    }
  ];

  return (
    <div className="bg-[#0a0400] min-h-screen text-white font-sans selection:bg-[#ff6b35]/30 overflow-x-hidden pb-24 border-t border-white/5">
      
      {/* FIRST HERO SECTION WITH TEXAS LLC STUDIO LAPTOP BACKGROUND */}
      <section className="relative w-full min-h-[auto] sm:min-h-[94vh] flex flex-col justify-between pt-20 sm:pt-28 pb-10 sm:pb-16 overflow-hidden border-b border-white/10 bg-[#040201]">
        
        {/* Top Breadcrumb */}
        <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-8 relative z-10 mb-2 sm:mb-0">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-widest text-white/75 bg-black/50 backdrop-blur-md px-3 sm:px-3.5 py-1.5 rounded-full border border-white/10">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link href="/services/llc-formation" className="hover:text-[#ff6b35] transition">LLC Formation</Link>
            <span>/</span>
            <span className="text-[#ff6b35] font-semibold">Texas LLC</span>
          </div>
        </div>

        {/* 3D Visual: Dedicated showcase on mobile (complete laptop mockup visible), full-bleed background on desktop */}
        <div className="relative sm:absolute inset-x-0 top-0 sm:top-12 sm:bottom-0 z-0 w-full h-[220px] xs:h-[260px] sm:h-auto my-2 sm:my-0">
          <Image
            src="/texas-llc-laptop.jpg"
            alt="Texas LLC Formation"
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
                <Star className="w-3.5 h-3.5 fill-[#ff6b35] text-[#ff6b35]" />
                <span>#2 Economy in the USA — Commercial Powerhouse</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                Texas LLC <br className="hidden xs:inline" />
                <span className="text-[#ff6b35]">Formation Service</span>
              </h1>
            </div>

            {/* Right Side: Easy Wording + CTA Button */}
            <div className="max-w-md space-y-4 text-left md:text-right flex flex-col items-start md:items-end">
              <p className="text-white/90 text-sm sm:text-base leading-relaxed drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]">
                Establish your company in Texas with 0% personal state income tax, strong US corporate credibility, and central access to major Amazon FBA warehouses.
              </p>

              <Link
                href={`https://wa.me/923142573033?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#ff6b35] hover:bg-[#ea5c2b] text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-lg shadow-[#ff6b35]/30 transition hover:scale-105"
              >
                <span>Start Texas LLC</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 relative z-10 pt-8">

        {/* Section 1: Bento Grid of Texas Advantages */}
        <div className="py-16 border-t border-white/10">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">The Texas Advantage</h2>
            <p className="text-white/60 text-sm">Built for serious volume sellers and international brand owners.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {texasBento.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#120703]/90 border border-white/10 hover:border-[#ff6b35]/40 p-7 rounded-2xl transition-all shadow-md group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#ff6b35]/10 border border-[#ff6b35]/20 flex items-center justify-center text-[#ff6b35]">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold text-[#ff6b35] bg-[#ff6b35]/10 border border-[#ff6b35]/20 px-2.5 py-0.5 rounded-full">
                      {item.highlight}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 2: Complete Package Card */}
        <div className="py-16 border-t border-white/10">
          <div className="max-w-2xl mx-auto bg-gradient-to-b from-[#140702] to-[#0d0401] border-2 border-[#ff6b35]/40 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
            <div className="absolute top-0 right-0 bg-[#ff6b35] text-black font-extrabold text-xs px-4 py-1.5 rounded-bl-2xl uppercase tracking-wider">
              Includes SOS State Fee
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white">Texas Turnkey Package</h3>
                <span className="text-[#ff6b35] text-xs font-semibold">100% Non-Resident Remote Setup</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-instrument italic text-3xl sm:text-4xl font-extrabold text-white">Complete Package</span>
              </div>
            </div>

            <p className="text-white/70 text-sm leading-relaxed mb-8">
              Includes the entire Texas Secretary of State statutory fee, full year of registered agent, commercial address, federal EIN, and US banking guidance.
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
              Order Texas LLC on WhatsApp
              <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
            </Link>
          </div>
        </div>

        {/* Section 3: FAQs */}
        <div className="py-12 border-t border-white/10">
          <div className="max-w-xl mx-auto text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Texas LLC FAQs</h2>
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
