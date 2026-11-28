"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowUpRight, 
  Check, 
  ShieldCheck, 
  ChevronDown, 
  Search,
  Factory,
  Camera,
  Boxes,
  FileCheck2,
  Zap,
  TrendingUp,
  Percent
} from "lucide-react";

interface PrivateLabelServiceUIProps {
  data?: any;
}

export default function PrivateLabelServiceUI({ data }: PrivateLabelServiceUIProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const whatsappMessage = "Hi AmazonFast, I want to discuss Amazon Private Label Account Management and launch phases.";

  const steps = [
    {
      step: "01",
      icon: Search,
      title: "Product Research",
      desc: "We find products that customers want to buy and that have good sales and profit potential."
    },
    {
      step: "02",
      icon: TrendingUp,
      title: "Competitor Research",
      desc: "We study other sellers, product prices, and customer reviews to find ways to make your product stand out."
    },
    {
      step: "03",
      icon: Factory,
      title: "Product Sourcing & Manufacturing",
      desc: "We find trusted manufacturers, compare prices, contact suppliers, and arrange product samples."
    },
    {
      step: "04",
      icon: ShieldCheck,
      title: "Brand Name & Product Design",
      desc: "We help you choose a brand name, create your product design, and review available patent information."
    },
    {
      step: "05",
      icon: FileCheck2,
      title: "Product Quality Check",
      desc: "We check product samples and work with manufacturers to make sure your products meet the required quality standards."
    },
    {
      step: "06",
      icon: Boxes,
      title: "Custom Packaging & Labeling",
      desc: "We design product packaging with your brand name, logo, and required Amazon labels."
    },
    {
      step: "07",
      icon: Camera,
      title: "Product Photography & Graphics",
      desc: "We arrange professional product photos, lifestyle images, and attractive graphics to make your products stand out."
    },
    {
      step: "08",
      icon: FileCheck2,
      title: "Amazon Listing & A+ Content",
      desc: "We create product titles, descriptions, bullet points, images, and A+ Content to help customers understand your products."
    },
    {
      step: "09",
      icon: Zap,
      title: "Amazon PPC & Advertising",
      desc: "We create and manage Amazon advertising campaigns to attract more customers, increase sales, and grow your brand."
    }
  ];

  const faqs = [
    {
      q: "What is Amazon Private Label?",
      a: "Amazon Private Label means selling products under your own brand name. You choose a product, create your brand, and sell it through your Amazon store."
    },
    {
      q: "How does your profit-sharing model work?",
      a: "After the first six months, we move to a profit-sharing model. You and AmazonFast share the agreed business profits according to the agreed terms."
    },
    {
      q: "What services do you provide?",
      a: "We help with product research, manufacturer selection, product design, packaging, photography, listing creation, and Amazon advertising."
    },
    {
      q: "Who owns the brand and Amazon account?",
      a: "Your brand and Amazon account remain yours, according to the agreed business terms."
    },
    {
      q: "How much investment do I need to start?",
      a: "Your investment depends on the product, manufacturing costs, order quantity, shipping, and advertising budget. We help you understand the requirements before starting."
    },
    {
      q: "How long does it take to launch a product?",
      a: "The timeline depends on product selection, manufacturing, packaging, shipping, and Amazon listing preparation."
    }
  ];

  return (
    <div className="bg-[#080503] min-h-screen text-white font-sans selection:bg-[#ff6b35]/30 overflow-x-hidden pb-24">
      
      {/* FIRST HERO SECTION WITH ACCOUNT MANAGEMENT 3D BACKGROUND IMAGE */}
      <section className="relative w-full min-h-[auto] sm:min-h-[94vh] flex flex-col justify-between pt-20 sm:pt-28 pb-10 sm:pb-16 overflow-hidden border-b border-white/10 bg-[#040201]">
        
        {/* Top Breadcrumb */}
        <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-8 relative z-10 mb-2 sm:mb-0">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-wider text-white/70 bg-black/50 backdrop-blur-md px-3 sm:px-3.5 py-1.5 rounded-full border border-white/10">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white transition">Services</Link>
            <span>/</span>
            <span className="text-[#ff6b35] font-semibold">Private Label Account Management</span>
          </div>
        </div>

        {/* 3D Visual: Dedicated showcase on mobile (complete 3D art visible), full-bleed background on desktop */}
        <div className="relative sm:absolute inset-x-0 top-0 sm:top-14 sm:bottom-0 z-0 w-full h-[220px] xs:h-[260px] sm:h-auto my-2 sm:my-0">
          <Image
            src="/private-label-bg.jpg?v=2"
            alt="Amazon Private Label Account Management"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-contain sm:object-cover object-center sm:object-top"
          />
          {/* Smooth blend */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#040201]/40 via-transparent to-[#040201] sm:from-[#040201]/60 sm:via-transparent sm:to-[#080503]" />
        </div>

        {/* Bottom Left & Right Text (Responsive stack on mobile, side-by-side on desktop) */}
        <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-8 relative z-10 mt-4 sm:mt-auto pt-2 sm:pt-40 md:pt-56">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
            
            {/* Left Side: Badge + Heading */}
            <div className="max-w-xl space-y-3 sm:space-y-3.5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff6b35]/15 border border-[#ff6b35]/35 text-[#ff6b35] text-[11px] sm:text-xs font-semibold">
                <span>Amazon Private Label Account Management</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                Start Your Own <br className="hidden xs:inline" />
                <span className="text-[#ff6b35]">Amazon Brand</span>
              </h1>
            </div>

            {/* Right Side: Easy Wording + CTA Button */}
            <div className="max-w-md space-y-4 text-left md:text-right flex flex-col items-start md:items-end">
              <p className="text-white/85 text-xs sm:text-base leading-relaxed drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]">
                Want to sell products under your own brand on Amazon? We help you choose the right products, find trusted manufacturers, create your brand, design packaging, and launch your products. Our team also helps manage your Amazon store and advertising.
              </p>

              <a 
                href={`https://wa.me/923142573033?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#ff6b35] hover:bg-[#ea5c2b] text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-lg shadow-[#ff6b35]/30 transition hover:scale-105"
              >
                <span>Get Started on WhatsApp</span>
                <ArrowUpRight size={16} />
              </a>
            </div>

          </div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 relative z-10 pt-16">

        {/* OUR SERVICES (9 STEPS) */}
        <div className="mb-20">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-1">
            <span className="text-xs uppercase tracking-wider text-[#ff6b35] font-bold">Our Services</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Everything You Need to Start Your Own Brand</h2>
            <p className="text-white/60 text-xs sm:text-sm">We help you at every step, from choosing the right product to launching and managing your Amazon brand.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {steps.map((st, idx) => {
              const IconC = st.icon;
              return (
                <div 
                  key={idx}
                  className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-[#ff6b35]/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#ff6b35]/15 flex items-center justify-center text-[#ff6b35]">
                      <IconC size={20} />
                    </div>
                    <span className="text-xs font-mono text-white/40">{st.step}.</span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2">{st.title}</h3>
                  <p className="text-xs text-white/60 leading-relaxed">{st.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* OUR PRICING SECTION */}
        <div className="mb-20">
          <div className="rounded-3xl bg-gradient-to-b from-[#1c0c05] via-[#120703] to-[#0a0401] border-2 border-[#ff6b35]/40 p-7 sm:p-10 max-w-4xl mx-auto">
            
            <div className="text-center mb-8 pb-6 border-b border-white/10">
              <span className="text-xs font-mono uppercase text-[#ff6b35] font-semibold">Our Pricing</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">Simple & Clear Payment Plan</h2>
              <p className="text-xs sm:text-sm text-white/60 mt-1">We follow a two-step payment plan to build and manage your Amazon Private Label business.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Step 1 */}
              <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                <span className="text-xs font-mono text-[#ff6b35] bg-[#ff6b35]/10 px-2.5 py-0.5 rounded-full border border-[#ff6b35]/20 inline-block mb-3">
                  Step 1: First 6 Months
                </span>
                <p className="text-xs text-white/70 leading-relaxed mb-4">
                  During the first six months, we work on building your brand and getting your products ready to sell on Amazon.
                </p>
                <div className="space-y-2 text-xs text-white/80">
                  {[
                    "Product Research",
                    "Competitor Research",
                    "Finding Manufacturers",
                    "Product Design & Development",
                    "Product Testing",
                    "Custom Packaging",
                    "Product Photography",
                    "Amazon Listing & A+ Content",
                    "PPC Campaign Setup"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Check size={14} className="text-[#ff6b35]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-gradient-to-b from-[#2a1309] to-black/60 border border-[#ff6b35]/60 rounded-2xl p-6">
                <span className="text-xs font-mono text-black bg-[#ff6b35] font-extrabold px-2.5 py-0.5 rounded-full inline-block mb-3">
                  Step 2: Month 7 Onwards
                </span>
                <p className="text-xs text-white/70 leading-relaxed mb-4">
                  After the first six months, we move to a profit-sharing model with no fixed monthly management fee.
                </p>
                <div className="space-y-2 text-xs text-white/85">
                  {[
                    "Profit Sharing Between You and AmazonFast",
                    "Daily Account Management",
                    "Advertising Management",
                    "Inventory Monitoring",
                    "Stock Reordering",
                    "Continuous Business Growth"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Check size={14} className="text-[#ff6b35]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* CTA */}
            <div className="mt-8 pt-6 border-t border-white/10 text-center">
              <a 
                href={`https://wa.me/923142573033?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#ff6b35] hover:bg-[#ea5c2b] text-white px-8 py-3.5 rounded-full font-bold text-sm transition"
              >
                <span>Get Started on WhatsApp</span>
                <ArrowUpRight size={16} />
              </a>
            </div>

          </div>
        </div>

        {/* FAQS SECTION */}
        <div className="max-w-2xl mx-auto mb-20">
          <div className="text-center mb-8 space-y-1">
            <span className="text-[#ff6b35] text-xs font-bold uppercase tracking-wider">Frequently Asked Questions</span>
            <h2 className="text-2xl font-bold text-white">Common Questions About Amazon Private Label</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="bg-white/[0.02] border border-white/10 rounded-xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-3"
                >
                  <span className="text-sm font-semibold text-white">{faq.q}</span>
                  <ChevronDown 
                    size={16} 
                    className={`text-[#ff6b35] shrink-0 transition-transform duration-300 ${openFaq === idx ? "rotate-180" : ""}`} 
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-4 pb-5 sm:px-5 pt-0 text-xs text-white/70 leading-relaxed border-t border-white/5 mt-2">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM FINAL CTA */}
        <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-8 sm:p-10 text-center">
          <div className="max-w-xl mx-auto space-y-3">
            <h2 className="text-2xl font-bold text-white">Ready to Start Your Own Amazon Brand?</h2>
            <p className="text-white/60 text-xs sm:text-sm">
              Have a product idea? Let us help you turn it into your own Amazon business. We support you with product research, manufacturing, branding, packaging, listings, and store management.
            </p>
            <div className="pt-2">
              <a 
                href={`https://wa.me/923142573033?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#ff6b35] hover:bg-[#ea5c2b] text-white px-8 py-3.5 rounded-full font-bold text-sm transition"
              >
                <span>Get Started on WhatsApp</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
