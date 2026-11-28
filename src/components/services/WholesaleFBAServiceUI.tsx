"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowUpRight, 
  Check, 
  ShieldCheck, 
  Truck, 
  ChevronDown, 
  Building2, 
  Store,
  Boxes
} from "lucide-react";
import { playTapSound } from "@/utils/sound";

interface WholesaleFBAServiceUIProps {
  data?: any;
}

export default function WholesaleFBAServiceUI({ data }: WholesaleFBAServiceUIProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const whatsappMessage = "Hi AmazonFast, I want to get started with the Complete Amazon Wholesale FBA Service.";

  const pillars = [
    {
      step: "01",
      icon: Building2,
      title: "Brand Approvals & Product Buying",
      desc: "We help you get brand approvals, find trusted suppliers, and buy genuine wholesale products for your Amazon store.",
      points: [
        "Apply for brand approvals",
        "Find trusted wholesale suppliers",
        "Check product prices and profit margins",
        "Purchase products with genuine invoices"
      ]
    },
    {
      step: "02",
      icon: Truck,
      title: "Product Preparation & FBA Shipments",
      desc: "We manage your product shipments and work with prep centers to make sure your inventory is ready for Amazon.",
      points: [
        "Create Amazon shipping plans",
        "Send product labels to prep centers",
        "Manage product packing and preparation",
        "Track shipments until they reach Amazon"
      ]
    },
    {
      step: "03",
      icon: Store,
      title: "Daily Amazon Store Management",
      desc: "We manage your Amazon Seller Central account and keep track of your daily store activities.",
      points: [
        "Manage product prices and Buy Box",
        "Monitor inventory and stock levels",
        "Arrange new stock when needed",
        "Check account health and performance",
        "Share monthly sales and profit reports"
      ]
    }
  ];

  const faqs = [
    {
      q: "How does your Amazon Wholesale management service work?",
      a: "We manage the complete process, including brand approvals, product sourcing, inventory purchasing, FBA shipments, and daily store operations."
    },
    {
      q: "What is included in brand purchasing?",
      a: "We help find trusted brands and suppliers, check product prices, and purchase genuine wholesale products with proper invoices."
    },
    {
      q: "How do you manage FBA shipments?",
      a: "We create shipping plans, coordinate with prep centers, arrange product labels, and track shipments until they reach Amazon."
    },
    {
      q: "How much money do I need to start Amazon Wholesale?",
      a: "Your investment depends on the products you choose, supplier prices, and the amount of inventory you want to purchase. We can help you plan your budget."
    },
    {
      q: "How does the profit-sharing model work?",
      a: "After the store starts generating sales, our management fee is based on an agreed percentage of net profit."
    }
  ];

  return (
    <div className="bg-[#080503] min-h-screen text-white font-sans selection:bg-[#ff6b35]/30 overflow-x-hidden pb-24">
      
      {/* FIRST HERO SECTION WITH WHOLESALE 3D BACKGROUND IMAGE */}
      <section className="relative w-full min-h-[auto] sm:min-h-[94vh] flex flex-col justify-between pt-20 sm:pt-28 pb-10 sm:pb-16 overflow-hidden border-b border-white/10 bg-[#040201]">
        
        {/* Top Breadcrumb */}
        <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-8 relative z-10 mb-2 sm:mb-0">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-wider text-white/70 bg-black/50 backdrop-blur-md px-3 sm:px-3.5 py-1.5 rounded-full border border-white/10">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white transition">Services</Link>
            <span>/</span>
            <span className="text-[#ff6b35] font-semibold">Wholesale Account Management</span>
          </div>
        </div>

        {/* 3D Visual: Dedicated showcase on mobile (complete WHOLESALE 3D art visible), full-bleed background on desktop */}
        <div className="relative sm:absolute inset-x-0 top-0 sm:top-14 sm:bottom-0 z-0 w-full h-[220px] xs:h-[260px] sm:h-auto my-2 sm:my-0">
          <Image
            src="/wholesale-fba-bg.jpg?v=2"
            alt="Amazon Wholesale Account Management"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-contain sm:object-cover object-center sm:object-top"
          />
          {/* Smooth top & bottom blend */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#040201]/40 via-transparent to-[#040201] sm:from-[#040201]/60 sm:via-transparent sm:to-[#080503]" />
        </div>

        {/* Bottom Left & Right Text (Responsive stack on mobile, side-by-side on desktop) */}
        <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-8 relative z-10 mt-4 sm:mt-auto pt-2 sm:pt-40 md:pt-56">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
            
            {/* Left Side: Badge + Heading + Quick Plan Pill */}
            <div className="max-w-xl space-y-3 sm:space-y-3.5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff6b35]/15 border border-[#ff6b35]/35 text-[#ff6b35] text-[11px] sm:text-xs font-semibold">
                <ShieldCheck size={14} className="shrink-0" />
                <span>Amazon Wholesale Account Management</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                Complete Amazon Wholesale <br className="hidden xs:inline" />
                <span className="text-[#ff6b35]">Store Management</span>
              </h1>

              <div className="inline-flex flex-col xs:flex-row items-start xs:items-center gap-2.5 sm:gap-4 bg-black/65 backdrop-blur-md border border-white/15 px-3.5 sm:px-4 py-2.5 rounded-2xl w-full sm:w-auto">
                <div>
                  <span className="text-[10px] sm:text-[11px] text-white/50 block">Phase 1 & 2</span>
                  <span className="text-xs sm:text-base font-bold text-white">Business Setup & Launch</span>
                </div>
                <div className="hidden xs:block w-px h-7 bg-white/15" />
                <div>
                  <span className="text-[10px] sm:text-[11px] text-white/50 block">Phase 3</span>
                  <span className="text-xs sm:text-base font-bold text-[#ff6b35]">Profit Share Model</span>
                </div>
              </div>
            </div>

            {/* Right Side: Easy Wording + CTA Button */}
            <div className="max-w-md space-y-4 text-left md:text-right flex flex-col items-start md:items-end">
              <p className="text-white/85 text-xs sm:text-base leading-relaxed drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]">
                We manage your Amazon Wholesale business from start to finish. Our team handles brand approvals, product purchasing, inventory, FBA shipments, and daily store management so you can focus on growing your business.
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

        {/* 3 CORE PILLARS */}
        <div className="mb-20">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-1">
            <span className="text-xs uppercase tracking-wider text-[#ff6b35] font-bold">3 Core Steps</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">How We Manage Your Amazon Store</h2>
            <p className="text-white/60 text-xs sm:text-sm">We take care of the main tasks needed to run and grow your Amazon Wholesale business.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pillars.map((pil, idx) => {
              const IconC = pil.icon;
              return (
                <div 
                  key={idx}
                  className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-[#ff6b35]/40 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#ff6b35]/15 flex items-center justify-center text-[#ff6b35]">
                        <IconC size={20} />
                      </div>
                      <span className="text-xs font-mono text-white/40">{pil.step}.</span>
                    </div>

                    <h3 className="text-base font-bold text-white mb-2">{pil.title}</h3>
                    <p className="text-xs text-white/60 leading-relaxed mb-5">{pil.desc}</p>
                  </div>

                  <div className="space-y-2 border-t border-white/10 pt-4">
                    {pil.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2 text-xs text-white/80">
                        <Check size={13} className="text-[#ff6b35] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* UNIFIED PROGRESSIVE PLAN */}
        <div className="mb-20">
          <div className="rounded-3xl bg-gradient-to-b from-[#1c0c05] via-[#120703] to-[#0a0401] border-2 border-[#ff6b35]/40 p-7 sm:p-10 max-w-4xl mx-auto">
            
            <div className="text-center mb-8 pb-6 border-b border-white/10">
              <span className="text-xs font-mono uppercase text-[#ff6b35] font-semibold">Our Working Process</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">A Simple Process to Grow Your Wholesale Business</h2>
              <p className="text-xs sm:text-sm text-white/60 mt-1">We follow three main steps to launch and manage your Amazon Wholesale store.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              
              {/* Phase 01 */}
              <div className="bg-black/40 border border-white/10 rounded-2xl p-5">
                <span className="text-xs font-mono text-[#ff6b35] bg-[#ff6b35]/10 px-2.5 py-0.5 rounded-full border border-[#ff6b35]/20 inline-block mb-2">
                  Phase 01 – Business Setup
                </span>
                <div className="mb-2">
                  <span className="text-lg sm:text-xl font-bold text-white block">Brand Approvals & Product Selection</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed mb-3">
                  We help you connect with brands and suppliers, check profitable products, and place your first inventory order.
                </p>
                <div className="space-y-1.5 text-xs text-white/80">
                  <div className="flex items-center gap-1.5">
                    <Check size={13} className="text-[#ff6b35]" />
                    <span>Brand applications</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check size={13} className="text-[#ff6b35]" />
                    <span>Supplier account setup</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check size={13} className="text-[#ff6b35]" />
                    <span>Product research</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check size={13} className="text-[#ff6b35]" />
                    <span>First inventory purchase</span>
                  </div>
                </div>
              </div>

              {/* Phase 02 */}
              <div className="bg-black/40 border border-white/10 rounded-2xl p-5">
                <span className="text-xs font-mono text-[#ff6b35] bg-[#ff6b35]/10 px-2.5 py-0.5 rounded-full border border-[#ff6b35]/20 inline-block mb-2">
                  Phase 02 – Store Launch
                </span>
                <div className="mb-2">
                  <span className="text-lg sm:text-xl font-bold text-white block">Product Shipping & FBA Setup</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed mb-3">
                  We prepare your products for Amazon, manage shipments, and help get your products ready for sale.
                </p>
                <div className="space-y-1.5 text-xs text-white/80">
                  <div className="flex items-center gap-1.5">
                    <Check size={13} className="text-[#ff6b35]" />
                    <span>Amazon shipment plans</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check size={13} className="text-[#ff6b35]" />
                    <span>Product labels and packaging</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check size={13} className="text-[#ff6b35]" />
                    <span>Prep center coordination</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check size={13} className="text-[#ff6b35]" />
                    <span>First products sent to Amazon</span>
                  </div>
                </div>
              </div>

              {/* Phase 03 */}
              <div className="bg-gradient-to-b from-[#2a1309] to-black/60 border border-[#ff6b35]/60 rounded-2xl p-5">
                <span className="text-xs font-mono text-black bg-[#ff6b35] font-extrabold px-2.5 py-0.5 rounded-full inline-block mb-2">
                  Phase 03 – Ongoing Store Management
                </span>
                <div className="mb-2">
                  <span className="text-lg sm:text-xl font-bold text-[#ffaa75] block">Profit Share Model</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed mb-3">
                  Once your store starts making sales, we continue managing its daily operations through a profit-sharing model instead of a fixed monthly management fee.
                </p>
                <div className="space-y-1.5 text-xs text-white/85">
                  <div className="flex items-center gap-1.5">
                    <Check size={13} className="text-[#ff6b35]" />
                    <span>Daily store management</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check size={13} className="text-[#ff6b35]" />
                    <span>Product price updates</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check size={13} className="text-[#ff6b35]" />
                    <span>Inventory management</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check size={13} className="text-[#ff6b35]" />
                    <span>Regular stock purchases</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check size={13} className="text-[#ff6b35]" />
                    <span>Monthly profit reports</span>
                  </div>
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
                  onClick={() => {
                    playTapSound();
                    setOpenFaq(openFaq === idx ? null : idx);
                  }}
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
            <h2 className="text-2xl font-bold text-white">Ready to Grow Your Amazon Wholesale Business?</h2>
            <p className="text-white/60 text-xs sm:text-sm">
              Let AmazonFast manage your products, inventory, shipments, and daily store activities. We handle the work while you focus on building your business.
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

