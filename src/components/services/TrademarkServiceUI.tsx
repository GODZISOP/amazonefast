"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowUpRight, 
  Check, 
  ShieldCheck, 
  Sparkles, 
  FileCheck, 
  ChevronDown, 
  Lock,
  Award,
  Type,
  Image as ImageIcon
} from "lucide-react";

interface TrademarkServiceUIProps {
  data?: any;
  defaultPlan?: "logo" | "word";
}

export default function TrademarkServiceUI({ data, defaultPlan }: TrademarkServiceUIProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const plans = [
    {
      id: "logo",
      name: "Logo Trademark",
      icon: ImageIcon,
      badge: "Logo Protection",
      tagline: "Protect Your Brand Logo Design",
      highlightTitle: "2–3 Days Serial Number",
      highlightSub: "Fast USPTO filing for Amazon Brand Registry",
      desc: "Best if your brand uses a unique logo design or symbol that you want to protect on your products and packaging.",
      features: [
        "Official US Trademark Registration (USPTO)",
        "Complete Logo Availability Check",
        "Filed by a Licensed US Attorney",
        "Serial Number Ready in 2 to 3 Days",
        "Fast Amazon Brand Registry Approval",
        "Unlocks A+ Content & Brand Store",
        "Protects Your Listings from Fake Sellers"
      ],
      whatsappMsg: "Hi AmazonFast, I want to get started with the Logo Trademark."
    },
    {
      id: "word",
      name: "Word Trademark",
      icon: Type,
      badge: "Most Popular",
      tagline: "Protect Your Brand Name in Any Style",
      highlightTitle: "Full Brand Name Protection",
      highlightSub: "Strongest legal protection for Amazon sellers",
      desc: "Gives you the strongest protection by securing your actual brand name words—even if you change your logo design in the future.",
      features: [
        "Official US Trademark Registration (USPTO)",
        "Complete Brand Name Availability Check",
        "Filed by a Licensed US Attorney",
        "Serial Number Ready in 2 to 3 Days",
        "Fast Amazon Brand Registry Approval",
        "No One Else Can Use Your Brand Name",
        "Unlocks A+ Content, Store & Video Ads",
        "Full Protection Against Copycats & Hijackers"
      ],
      whatsappMsg: "Hi AmazonFast, I want to get started with the Word Trademark."
    }
  ];

  const steps = [
    {
      step: "01",
      title: "Name & Logo Search",
      desc: "We check the USPTO database to make sure your name or logo is available and safe to register."
    },
    {
      step: "02",
      title: "USPTO Application Filing",
      desc: "Our licensed US attorney files your official application directly with the government."
    },
    {
      step: "03",
      title: "Serial Number in 2-3 Days",
      desc: "You get your official USPTO serial number within 48 to 72 hours."
    },
    {
      step: "04",
      title: "Amazon Brand Registry",
      desc: "We enroll your serial number on Amazon to activate Brand Registry immediately."
    }
  ];

  const faqs = [
    {
      q: "What is the difference between a Logo Trademark and a Word Trademark?",
      a: "A Logo Trademark protects your exact visual artwork and symbol. A Word Trademark protects the actual name/words in any font or styling. Wordmarks give the strongest protection on Amazon because no one can use your brand name text."
    },
    {
      q: "Can I get Amazon Brand Registry before final trademark approval?",
      a: "Yes! Amazon allows you to enroll in Brand Registry as soon as you have an active USPTO application serial number (usually within 2 to 3 days of filing). You do not need to wait months for final registration."
    },
    {
      q: "What does Amazon Brand Registry give me?",
      a: "Brand Registry unlocks A+ Content (EBC), your own Amazon Storefront, Sponsored Brands video ads, Amazon Brand Analytics, and fast removal of unauthorized counterfeiters."
    },
    {
      q: "Are the government and attorney fees included in the package?",
      a: "Yes. Both the Logo package and Word package include your attorney filing fee, clearance search, and application setup."
    }
  ];

  return (
    <div className="bg-[#080503] min-h-screen text-white font-sans selection:bg-[#ff6b35]/30 overflow-x-hidden pb-24">
      
      {/* FIRST HERO SECTION WITH BRAND REGISTRY 3D BACKGROUND IMAGE */}
      <section className="relative w-full min-h-[auto] sm:min-h-[94vh] flex flex-col justify-between pt-20 sm:pt-28 pb-10 sm:pb-16 overflow-hidden border-b border-white/10 bg-[#040201]">
        
        {/* Top Breadcrumb */}
        <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-8 relative z-10 mb-2 sm:mb-0">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-wider text-white/70 bg-black/50 backdrop-blur-md px-3 sm:px-3.5 py-1.5 rounded-full border border-white/10">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white transition">Services</Link>
            <span>/</span>
            <span className="text-[#ff6b35] font-semibold">Trademark & Brand Registry</span>
          </div>
        </div>

        {/* 3D Visual: Dedicated showcase on mobile (complete 3D art visible), full-bleed background on desktop */}
        <div className="relative sm:absolute inset-x-0 top-0 sm:top-14 sm:bottom-0 z-0 w-full h-[220px] xs:h-[260px] sm:h-auto my-2 sm:my-0">
          <Image
            src="/brand-registry-bg.jpg"
            alt="Amazon Trademark & Brand Registry"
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
                <ShieldCheck size={14} className="shrink-0" />
                <span>USPTO Registered & Amazon Brand Registry</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                Amazon Trademark & <br className="hidden xs:inline" />
                <span className="text-[#ff6b35]">Brand Registry Protection</span>
              </h1>
            </div>

            {/* Right Side: Easy Wording + CTA Button */}
            <div className="max-w-md space-y-4 text-left md:text-right flex flex-col items-start md:items-end">
              <p className="text-white/85 text-sm sm:text-base leading-relaxed drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]">
                Protect your brand name and logo legally with the USPTO. Get your official serial number in 2 to 3 days to unlock Amazon Brand Registry, A+ Content, and brand protection.
              </p>

              <a 
                href={`https://wa.me/923142573033?text=${encodeURIComponent("Hi AmazonFast, I want to register my Trademark and Amazon Brand Registry.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#ff6b35] hover:bg-[#ea5c2b] text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-lg shadow-[#ff6b35]/30 transition hover:scale-105"
              >
                <span>Get Started on WhatsApp</span>
                <ArrowUpRight size={16} />
              </a>
            </div>

          </div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 relative z-10 pt-16">

        {/* 2 MAIN PLANS (LOGO & WORDMARK) */}
        <div className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {plans.map((p) => {
              const IconC = p.icon;
              const isSelected = defaultPlan === p.id;
              return (
                <div 
                  key={p.id}
                  className={`rounded-3xl p-6 sm:p-9 flex flex-col justify-between transition-all relative overflow-hidden ${
                    p.id === "word"
                      ? "bg-gradient-to-b from-[#1c0c05] via-[#120703] to-[#0a0401] border-2 border-[#ff6b35] shadow-[0_0_40px_rgba(255,107,53,0.2)]"
                      : "bg-white/[0.03] border border-white/10 hover:border-white/25"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#ff6b35]/15 flex items-center justify-center text-[#ff6b35]">
                        <IconC size={24} />
                      </div>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        p.id === "word"
                          ? "bg-[#ff6b35] text-black font-bold"
                          : "text-[#ff6b35] bg-[#ff6b35]/10 border border-[#ff6b35]/20"
                      }`}>
                        {p.badge}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-1">{p.name}</h3>
                    <p className="text-xs text-[#ffaa75] font-semibold mb-4">{p.tagline}</p>

                    <div className="my-4 pb-4 border-b border-white/10">
                      <span className="text-xl sm:text-2xl font-extrabold text-white block">
                        {p.highlightTitle}
                      </span>
                      <span className="text-xs text-white/50 block mt-1">{p.highlightSub}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-white/75 leading-relaxed mb-6">
                      {p.desc}
                    </p>

                    <div className="space-y-2.5 mb-8">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-white/40 block">
                        What You Get:
                      </span>
                      {p.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs sm:text-sm text-white/85">
                          <Check size={14} className="text-[#ff6b35] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a 
                    href={`https://wa.me/923142573033?text=${encodeURIComponent(p.whatsappMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                      p.id === "word"
                        ? "bg-[#ff6b35] hover:bg-[#ea5c2b] text-white shadow-lg shadow-[#ff6b35]/30"
                        : "bg-white/10 hover:bg-white/20 text-white border border-white/15"
                    }`}
                  >
                    <span>Get Started on WhatsApp</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {/* SIMPLE 4 STEPS */}
        <div className="mb-20">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-1">
            <span className="text-xs uppercase tracking-wider text-[#ff6b35] font-bold">Fast Process</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">How It Works in 4 Steps</h2>
            <p className="text-white/60 text-xs sm:text-sm">We handle the entire filing so you can unlock Brand Registry fast.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((st, idx) => (
              <div key={idx} className="bg-white/[0.03] border border-white/10 rounded-2xl p-5">
                <span className="text-xs font-mono text-[#ff6b35] font-bold block mb-2">{st.step}</span>
                <h3 className="text-sm font-bold text-white mb-1.5">{st.title}</h3>
                <p className="text-xs text-white/60 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQS SECTION */}
        <div className="max-w-2xl mx-auto mb-20">
          <div className="text-center mb-8 space-y-1">
            <span className="text-[#ff6b35] text-xs font-bold uppercase tracking-wider">Common Questions</span>
            <h2 className="text-2xl font-bold text-white">Frequently Asked Questions</h2>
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
            <h2 className="text-2xl font-bold text-white">Protect your brand name today</h2>
            <p className="text-white/60 text-xs sm:text-sm">
              Pay Now via WhatsApp and send us your brand name or logo. We will run your clearance search and file within 24 hours.
            </p>
            <div className="pt-2">
              <a 
                href={`https://wa.me/923142573033?text=${encodeURIComponent("Hi AmazonFast, I want to Pay Now for Trademark & Brand Registry.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#ff6b35] hover:bg-[#ea5c2b] text-white px-8 py-3.5 rounded-full font-bold text-sm transition"
              >
                <span>Pay Now</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
