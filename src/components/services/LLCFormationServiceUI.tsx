"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowRight, 
  ArrowUpRight, 
  Check, 
  ShieldCheck, 
  Building, 
  Globe2, 
  Zap, 
  CreditCard, 
  ChevronDown, 
  CheckCircle2, 
  Star,
  Sparkles,
  Award
} from "lucide-react";

interface LLCFormationServiceUIProps {
  data: any;
}

export default function LLCFormationServiceUI({ data }: LLCFormationServiceUIProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const whatsappMessage = "Hi AmazonFast, I want to consult about forming a US LLC for my Amazon/Stripe business.";

  const states = [
    {
      name: "Wyoming LLC",
      slug: "wyoming-llc",
      tagline: "#1 Choice for Non-Residents",
      badge: "Most Popular",
      badgeColor: "bg-[#ff6b35] text-black",
      border: "border-white/10 hover:border-[#ff6b35]/60",
      accent: "text-[#ff6b35]",
      desc: "Top privacy, anonymous member protection, $0 state income tax, and the lowest ongoing annual report fees in the nation.",
      highlights: ["Strong Privacy & Anonymity", "Low Annual Report Fees", "0% State Income Tax", "Fastest Approval Timeline"]
    },
    {
      name: "Florida LLC",
      slug: "florida-llc",
      tagline: "East Coast E-Commerce Gateway",
      badge: "Best Value",
      badgeColor: "bg-[#ff6b35] text-black",
      border: "border-white/10 hover:border-[#ff6b35]/60",
      accent: "text-[#ff6b35]",
      desc: "Ideal for sellers importing cargo through East Coast ports. Direct Sunbiz electronic processing and $0 personal state income tax.",
      highlights: ["State Fee Included", "0% Personal Income Tax", "Direct Sunbiz Electronic Filing", "Prime Amazon East Coast Hub"]
    },
    {
      name: "Texas LLC",
      slug: "texas-llc",
      tagline: "Commercial Industrial Powerhouse",
      badge: "High Growth",
      badgeColor: "bg-[#ff6b35] text-black",
      border: "border-white/10 hover:border-[#ff6b35]/60",
      accent: "text-[#ff6b35]",
      desc: "Establish your firm in the #2 economy in the US with top-tier corporate status and central logistics across major Amazon fulfillment centers.",
      highlights: ["Texas SOS Fee Included", "0% Personal Income Tax", "Top Corporate Prestige", "Tier-1 Physical Bank Weight"]
    }
  ];

  const coreBenefits = [
    {
      icon: ShieldCheck,
      title: "100% Non-Resident Remote Setup",
      desc: "No US visa, travel, or Social Security Number (SSN) required. Form your entity purely with your foreign passport."
    },
    {
      icon: CreditCard,
      title: "US Business Banking & Stripe Ready",
      desc: "Guaranteed support to open US business bank accounts (Mercury, Relay, Wise, Chase) and verified Stripe accounts."
    },
    {
      icon: Globe2,
      title: "Amazon US Seller Central Compliant",
      desc: "Full legal infrastructure with US physical address, EIN, and utility bill documentation to pass Amazon seller verification."
    },
    {
      icon: Zap,
      title: "Mandatory FinCEN BOI Included",
      desc: "We file your mandatory Beneficial Ownership Information (BOI) compliance with the US Treasury at no extra cost."
    }
  ];

  const formationSteps = [
    {
      num: "01",
      title: "State & Name Selection",
      desc: "Pick your ideal state (Wyoming, Florida, or Texas) and provide company name options with passport copy."
    },
    {
      num: "02",
      title: "State Secretary of State Approval",
      desc: "We file your Articles of Organization with registered agent appointment and commercial US address."
    },
    {
      num: "03",
      title: "IRS Federal EIN Tax ID Issuance",
      desc: "We submit Form SS-4 directly to the IRS to assign your official Employer Identification Number without SSN."
    },
    {
      num: "04",
      title: "Bank Account & Amazon Launch",
      desc: "We guide your application for US business bank accounts (Mercury/Relay/Wise) and connect to Amazon Seller Central."
    }
  ];

  const faqs = [
    {
      q: "Which state is best for my Amazon FBA business?",
      a: "For most non-resident e-commerce sellers, Wyoming is the #1 recommended choice because of its zero state income tax, low annual report fee, and total member privacy. If you want great East Coast logistics, Florida is exceptional. If you want strong corporate presence with central US logistics, Texas is unmatched."
    },
    {
      q: "Can I form a US LLC if I don't live in the United States?",
      a: "Yes! Anyone from any country (except sanctioned countries) can legally own and operate a US LLC. You do not need to visit the United States."
    },
    {
      q: "What documents do I need to get started?",
      a: "All you need is a valid foreign passport and basic contact information. We handle all US-side filings, registered agents, addresses, and IRS interactions."
    },
    {
      q: "Will this LLC allow me to accept international payments?",
      a: "Yes. Once your LLC and EIN are approved, you can open US business bank accounts (Mercury, Relay, Wise) and activate a US Stripe account to accept credit card payments globally."
    }
  ];

  return (
    <div className="bg-[#080503] min-h-screen text-white font-sans selection:bg-[#ff6b35]/30 overflow-x-hidden pb-24">
      
      {/* FIRST HERO SECTION WITH LLC FORMATION 3D BACKGROUND IMAGE */}
      <section className="relative w-full min-h-[auto] sm:min-h-[94vh] flex flex-col justify-between pt-20 sm:pt-28 pb-10 sm:pb-16 overflow-hidden border-b border-white/10 bg-[#040201]">
        
        {/* Top Breadcrumb */}
        <div className="max-w-[1300px] w-full mx-auto px-4 sm:px-8 relative z-10 mb-2 sm:mb-0">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-widest text-white/70 bg-black/50 backdrop-blur-md px-3 sm:px-3.5 py-1.5 rounded-full border border-white/10">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white transition">Services</Link>
            <span>/</span>
            <span className="text-[#ff6b35] font-semibold">LLC Formation</span>
          </div>
        </div>

        {/* 3D Visual: Dedicated showcase on mobile (complete 3D art visible), full-bleed background on desktop */}
        <div className="relative sm:absolute inset-x-0 top-0 sm:top-14 sm:bottom-0 z-0 w-full h-[220px] xs:h-[260px] sm:h-auto my-2 sm:my-0">
          <Image
            src="/llc-formation-bg.jpg"
            alt="US LLC Formation"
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
        <div className="max-w-[1300px] w-full mx-auto px-4 sm:px-8 relative z-10 mt-4 sm:mt-auto pt-2 sm:pt-40 md:pt-56">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
            
            {/* Left Side: Badge + Heading */}
            <div className="max-w-xl space-y-3 sm:space-y-3.5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff6b35]/15 border border-[#ff6b35]/35 text-[#ff6b35] text-[11px] sm:text-xs font-semibold">
                <span>Complete US Company Setup for Non-Residents</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                US LLC Formation <br className="hidden xs:inline" />
                <span className="text-[#ff6b35]">For Global Amazon Sellers</span>
              </h1>
            </div>

            {/* Right Side: Easy Wording + CTA Button */}
            <div className="max-w-md space-y-4 text-left md:text-right flex flex-col items-start md:items-end">
              <p className="text-white/85 text-xs sm:text-base leading-relaxed drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]">
                Register your US LLC 100% online from anywhere—complete with state filing, registered agent, US address, IRS EIN tax number, and business bank setup for Amazon Wholesale.
              </p>

              <Link
                href={`https://wa.me/923142573033?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#ff6b35] hover:bg-[#ea5c2b] text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-lg shadow-[#ff6b35]/30 transition hover:scale-105"
              >
                <span>Consult Free on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      <div className="max-w-[1300px] mx-auto px-4 sm:px-8 relative z-10 pt-14">

        {/* 4 State Selection Grid (Direct links to each individual state page) */}
        <div className="pt-6 pb-20">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-3">
              Choose Your US Formation State
            </h2>
            <p className="text-white/60 text-sm sm:text-base">
              Every state has distinct tax, privacy, and logistics benefits. Explore full details below:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {states.map((st) => (
              <div
                key={st.slug}
                className={`bg-[#120904]/90 backdrop-blur-xl border ${st.border} rounded-3xl p-6 sm:p-9 flex flex-col justify-between shadow-2xl transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${st.badgeColor}`}>
                      {st.badge}
                    </span>
                    <span className="text-xs font-bold text-[#ff6b35] bg-[#ff6b35]/10 border border-[#ff6b35]/20 px-3 py-1 rounded-full uppercase tracking-wider">
                      Turnkey Setup
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-1">
                    {st.name}
                  </h3>
                  <span className={`text-xs font-semibold uppercase tracking-wider block mb-4 ${st.accent}`}>
                    {st.tagline}
                  </span>

                  <p className="text-white/70 text-sm leading-relaxed mb-6">
                    {st.desc}
                  </p>

                  <div className="space-y-2.5 mb-8 border-t border-white/10 pt-5">
                    {st.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs text-white/85">
                        <Check className="w-3.5 h-3.5 text-[#ff6b35] shrink-0 stroke-[3]" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/services/${st.slug}`}
                  className="w-full py-3.5 rounded-xl bg-white/5 hover:bg-[#ff6b35] hover:text-black text-white font-bold text-sm flex items-center justify-center gap-2 border border-white/15 transition-all duration-300 group-hover:border-[#ff6b35]"
                >
                  View Full {st.name} Details
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Core Benefits */}
        <div className="py-20 border-t border-white/10">
          <div className="text-center max-w-xl mx-auto mb-14">
            <h2 className="text-3xl font-bold text-white mb-2">Why Form With AmazonFast?</h2>
            <p className="text-white/60 text-sm">We provide full legal compliance, zero rejection guarantee, and lifetime guidance.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreBenefits.map((b, idx) => {
              const IconComponent = b.icon;
              return (
                <div key={idx} className="bg-[#120904] border border-white/10 p-6 rounded-2xl hover:border-[#ff6b35]/40 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-[#ff6b35]/10 border border-[#ff6b35]/20 flex items-center justify-center text-[#ff6b35] mb-4">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-white text-base mb-2">{b.title}</h3>
                  <p className="text-white/60 text-xs leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4-Step Roadmap */}
        <div className="py-20 border-t border-white/10">
          <div className="text-center max-w-xl mx-auto mb-14">
            <h2 className="text-3xl font-bold text-white mb-2">How It Works</h2>
            <p className="text-white/60 text-sm">From application to full bank activation in 4 structured steps.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {formationSteps.map((s, idx) => (
              <div key={idx} className="bg-[#120904] border border-white/10 p-6 rounded-2xl relative">
                <span className="font-instrument italic text-3xl font-bold text-[#ff6b35] block mb-3">{s.num}</span>
                <h4 className="font-bold text-white text-base mb-2">{s.title}</h4>
                <p className="text-white/60 text-xs leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="py-16 border-t border-white/10">
          <div className="max-w-xl mx-auto text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Frequently Asked Questions</h2>
            <p className="text-white/60 text-sm">Clear answers to common questions about non-resident US LLCs.</p>
          </div>

          <div className="max-w-2xl mx-auto space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-[#120904] border border-white/10 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 text-white font-semibold text-sm hover:text-[#ff6b35] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-white/50 transition-transform ${isOpen ? "rotate-180" : ""}`} />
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
