"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  TrendingUp,
  Search,
  ShoppingBag,
  PenTool,
  UserPlus,
  Building2,
  ShieldCheck,
  Globe2,
  Landmark,
  Check,
  ArrowRight,
  Award,
  Boxes,
  Wallet,
  CreditCard
} from "lucide-react";

export interface ServiceItem {
  name: string;
  slug: string;
  category: "amazon" | "llc" | "banking";
  categoryLabel: string;
  tag: string;
  tagColor?: string;
  description: string;
  icon: any;
  highlights: string[];
}

export const servicesData: ServiceItem[] = [
  {
    name: "Amazon Account Creation",
    slug: "amazon-account-creation",
    category: "amazon",
    categoryLabel: "Amazon Growth",
    tag: "Guaranteed Setup",
    tagColor: "bg-[#ff6b35] text-black font-bold",
    description: "End-to-end US Amazon Seller Central setup with verified business credentials, tax ID integration, and full account health optimization.",
    icon: UserPlus,
    highlights: ["US-based business entity setup", "Tax ID & EIN registration", "Full account health from day one"]
  },
  {
    name: "FBA Store Automation",
    slug: "fba-store-automation",
    category: "amazon",
    categoryLabel: "Amazon Growth",
    tag: "Hands-Free Store",
    tagColor: "bg-[#ff6b35] text-black font-bold",
    description: "Completely hands-free Amazon FBA store: product research, sourcing, inventory, shipments, and daily account management — all done for you.",
    icon: Boxes,
    highlights: ["End-to-end hands-free operation", "Daily store management & health checks", "Full account scaling & optimization"]
  },
  {
    name: "LLC Formation",
    slug: "llc-formation",
    category: "llc",
    categoryLabel: "US Corporate",
    tag: "All US States",
    tagColor: "bg-[#ff6b35] text-black font-bold",
    description: "Complete US LLC company formation with EIN, registered agent, and all legal documentation to operate your Amazon business globally.",
    icon: Building2,
    highlights: ["Wyoming, Florida & Texas options", "EIN & Registered Agent included", "Complete US legal documentation"]
  },
  {
    name: "Wholesale Account Management",
    slug: "amazon-wholesale-fba",
    category: "amazon",
    categoryLabel: "Amazon Growth",
    tag: "Turnkey Wholesale",
    tagColor: "bg-[#ff6b35] text-black font-bold",
    description: "Complete wholesale operations: direct brand purchasing, Send-to-Amazon shipment plans, prep center labels, and daily BuyBox store management.",
    icon: Boxes,
    highlights: ["Brand approvals & real invoices", "Send-to-Amazon (STA) shipment plans", "Complete inventory & BuyBox management"]
  },
  {
    name: "Private Label Account Management",
    slug: "amazon-private-label",
    category: "amazon",
    categoryLabel: "Amazon Growth",
    tag: "End-to-End Brand",
    tagColor: "bg-[#ff6b35] text-black font-bold",
    description: "Build your brand from scratch. Product finding, competitor research, factory sourcing, patent check, product testing, custom packaging, photos, A+ content, and PPC ads.",
    icon: ShoppingBag,
    highlights: ["Complete launch from scratch", "Sourcing, testing & patent clearance", "Custom packaging, A+ content & PPC"]
  },
  {
    name: "Brand Approvals",
    slug: "brand-approvals",
    category: "amazon",
    categoryLabel: "Amazon Growth",
    tag: "High-Margin Brands",
    tagColor: "bg-[#ff6b35] text-black font-bold",
    description: "Get official approvals to sell big brands on Amazon. Official Letter of Authorization (LOA), Brand Registry approval, Proforma Invoices, Paid Invoices, and complete account setup.",
    icon: ShieldCheck,
    highlights: ["20% to 70% Profit Margin Brands", "Letter of Authorization (LOA) & invoices", "Full ungating setup in Seller Central"]
  },
  {
    name: "Trademark & Brand Registry",
    slug: "trademark-brand-registry",
    category: "amazon",
    categoryLabel: "Amazon Growth",
    tag: "USPTO Protection",
    tagColor: "bg-[#ff6b35] text-black font-bold",
    description: "Official USPTO trademark filing. Get your serial number in 2 to 3 days to unlock Amazon Brand Registry, A+ Content, video ads, and protect against copycats.",
    icon: Award,
    highlights: ["Logo & Wordmark Protection", "Serial number in 2 to 3 days", "Instant Amazon Brand Registry access"]
  },
  {
    name: "Payoneer Setup",
    slug: "payoneer-wallet",
    category: "banking",
    categoryLabel: "Banking & Wallets",
    tag: "Digital Wallet",
    tagColor: "bg-[#ff6b35] text-black font-bold",
    description: "Set up a verified Payoneer account to receive international Amazon payouts safely with low conversion fees.",
    icon: Wallet,
    highlights: ["Fast account approval", "Multi-currency receiving accounts", "Direct Amazon payout integration"]
  },
  {
    name: "Wise Setup",
    slug: "wise-wallet",
    category: "banking",
    categoryLabel: "Banking & Wallets",
    tag: "Digital Wallet",
    tagColor: "bg-[#ff6b35] text-black font-bold",
    description: "Get your Wise business account set up properly for Amazon to receive USD payouts with real exchange rates and low fees.",
    icon: Globe2,
    highlights: ["Real mid-market exchange rate", "Local bank details in 10+ currencies", "Seamless Seller Central connection"]
  },
  {
    name: "Airwallex Setup",
    slug: "airwallex-wallet",
    category: "banking",
    categoryLabel: "Banking & Wallets",
    tag: "Digital Wallet",
    tagColor: "bg-[#ff6b35] text-black font-bold",
    description: "Open an Airwallex global business account for smooth Amazon payouts, virtual cards, and multi-currency management.",
    icon: CreditCard,
    highlights: ["Global accounts in 11+ currencies", "Virtual Visa company cards", "Built for e-commerce sellers"]
  },
  {
    name: "Stripe Setup",
    slug: "stripe-setup",
    category: "banking",
    categoryLabel: "Banking & Wallets",
    tag: "Payment Gateway",
    tagColor: "bg-[#ff6b35] text-black font-bold",
    description: "Complete Stripe business account setup to accept international customer payments and manage cash flow smoothly.",
    icon: CreditCard,
    highlights: ["Accept global card payments", "Verified US business setup", "Smooth e-commerce integration"]
  },
  {
    name: "Chase Bank Setup",
    slug: "chase-bank",
    category: "banking",
    categoryLabel: "Banking & Wallets",
    tag: "Physical US Bank",
    tagColor: "bg-[#ff6b35] text-black font-bold",
    description: "Get a trusted physical US business bank account with Chase Bank for strong credibility and reliable wholesale payments.",
    icon: Landmark,
    highlights: ["Top-tier US physical bank", "High trust with Amazon & suppliers", "Secure domestic & wire transfers"]
  },
  {
    name: "Bank of America Setup",
    slug: "bank-of-america",
    category: "banking",
    categoryLabel: "Banking & Wallets",
    tag: "Physical US Bank",
    tagColor: "bg-[#ff6b35] text-black font-bold",
    description: "Open a physical Bank of America business account tailored for international Amazon sellers and wholesale brands.",
    icon: Landmark,
    highlights: ["Trusted US physical business bank", "Global wire transfer support", "Smooth Amazon payout verification"]
  }
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number]
    }
  })
};

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState<"all" | "amazon" | "llc" | "banking">("all");

  const filteredServices = activeTab === "all"
    ? servicesData
    : servicesData.filter(s => s.category === activeTab);

  const whatsappMessage = "Hi AmazonFast, I would like to consult about your services.";

  return (
    <div className="relative font-sans bg-[#080503] text-white pt-32 pb-24 min-h-screen overflow-hidden selection:bg-[#ff6b35]/30">

      {/* Background ambient glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-gradient-to-b from-[#ff6b35]/15 via-[#f97316]/5 to-transparent blur-[160px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 relative z-10">

        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 mb-6"
        >
          <Link href="/" className="hover:text-white transition">Home</Link>
          <span>/</span>
          <span className="text-[#ff6b35] font-semibold">All Services</span>
        </motion.div>

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ff6b35]/15 border border-[#ff6b35]/30 text-[#ff6b35] text-xs sm:text-sm font-semibold mb-6"
          >
            <Sparkles className="w-4 h-4" />
            <span>Full-Spectrum E-Commerce & Corporate Solutions</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-6 leading-[1.1]"
          >
            Services Built To <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-[#ff6b35]">
              Scale Global Brands
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="text-white/70 text-base sm:text-lg leading-relaxed"
          >
            From complete USA Amazon Wholesale FBA management and direct brand approvals to turnkey US LLC formation and business banking for global sellers.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12"
        >
          {[
            { id: "all", label: "All Services", count: servicesData.length },
            { id: "amazon", label: "Amazon Growth", count: servicesData.filter(s => s.category === "amazon").length },
            { id: "llc", label: "US LLC Formation", count: servicesData.filter(s => s.category === "llc").length },
            { id: "banking", label: "Banking & Wallets", count: servicesData.filter(s => s.category === "banking").length },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${isActive
                    ? "bg-[#ff6b35] text-black shadow-[0_0_20px_rgba(255,107,53,0.35)] scale-105"
                    : "bg-[#120703]/80 text-white/70 hover:text-white border border-white/10 hover:border-white/20"
                  }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[11px] px-2 py-0.5 rounded-full ${isActive ? "bg-black/20 text-black font-bold" : "bg-white/10 text-white/50"}`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Services Grid — staggered whileInView */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.slug}
                custom={idx % 3}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={cardVariants}
                className="group bg-[#120703]/90 backdrop-blur-xl border border-white/10 hover:border-[#ff6b35]/50 rounded-3xl p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(255,107,53,0.15)] relative overflow-hidden flex flex-col justify-between"
              >
                {/* Subtle orange hover glow */}
                <div className="absolute top-0 right-0 w-36 h-36 bg-[#ff6b35]/15 blur-[55px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white/50 px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
                      {service.categoryLabel}
                    </span>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${service.tagColor || "bg-[#ff6b35]/15 text-[#ff6b35] border border-[#ff6b35]/30"}`}>
                      {service.tag}
                    </span>
                  </div>

                  <div className="mb-5 bg-[#ff6b35]/10 w-14 h-14 flex items-center justify-center rounded-2xl border border-[#ff6b35]/20 group-hover:border-[#ff6b35]/50 group-hover:scale-110 transition-all duration-300">
                    <IconComponent className="text-[#ff6b35] w-7 h-7" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold mb-3 text-white tracking-tight group-hover:text-[#ff6b35] transition-colors">
                    {service.name}
                  </h3>

                  <p className="text-white/65 text-sm leading-relaxed mb-6 font-normal">
                    {service.description}
                  </p>

                  <div className="space-y-2 mb-6 border-t border-white/10 pt-4">
                    {service.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-center gap-2 text-xs text-white/80">
                        <Check className="w-3.5 h-3.5 text-[#ff6b35] shrink-0 stroke-[3]" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/services/${service.slug}`}
                  className="w-full mt-2 py-3 px-4 rounded-xl bg-white/5 hover:bg-[#ff6b35] text-white hover:text-black font-bold text-sm flex items-center justify-center gap-2 border border-white/15 hover:border-[#ff6b35] transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(255,107,53,0.3)]"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Consultation Banner */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#170a04] via-[#120703] to-[#170a04] border border-[#ff6b35]/30 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[#ff6b35]/5 blur-3xl pointer-events-none" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-3 relative">
            Need a Custom Package or Strategy?
          </h2>
          <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto mb-6 relative">
            Speak directly with our senior Amazon and US corporate specialists to design a tailor-made roadmap for your brand.
          </p>
          <Link
            href={`https://wa.me/923142573033?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#ff6b35] hover:bg-[#ff824d] text-black font-bold text-sm sm:text-base transition-all shadow-[0_0_25px_rgba(255,107,53,0.4)] hover:scale-105 relative"
          >
            Consult Free on WhatsApp
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </Link>
        </motion.div>

      </div>
    </div>
  );
}
