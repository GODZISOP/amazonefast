"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowUpRight, 
  Check, 
  ShieldCheck, 
  Globe2, 
  FileText, 
  Mail, 
  CreditCard, 
  Building, 
  Sparkles, 
  ChevronDown, 
  AlertCircle,
  CheckCircle2,
  Lock,
  ArrowRight
} from "lucide-react";

interface AmazonAccountCreationServiceUIProps {
  data?: any;
}

export default function AmazonAccountCreationServiceUI({ data }: AmazonAccountCreationServiceUIProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const whatsappMessage = "Hi AmazonFast, I want help creating my Amazon Seller Account.";

  const requiredDocuments = [
    {
      num: "01",
      icon: Mail,
      title: "A New Gmail Account",
      badge: "Account Email",
      desc: "A separate email address that you can use for your Amazon Seller Account. It should not be connected to another Amazon seller account."
    },
    {
      num: "02",
      icon: FileText,
      title: "Recent Bank Statement",
      badge: "Bank Statement",
      desc: "A bank statement from Wise, Payoneer, or your local bank. It should be recent and show your full name and address clearly."
    },
    {
      num: "03",
      icon: ShieldCheck,
      title: "Valid ID or Passport",
      badge: "Identity Documents",
      desc: "You need a clear copy of your government-issued identity document.\n• Pakistan: CNIC or Passport\n• India: Aadhaar Card or Passport\n• Other Countries: National ID or Passport\nMake sure all details are clear and easy to read."
    },
    {
      num: "04",
      icon: Building,
      title: "Utility Bill",
      badge: "Address Proof",
      desc: "An electricity, gas, water, or internet bill showing your name and home address. Your details should match your account information."
    },
    {
      num: "05",
      icon: CreditCard,
      title: "Visa or Mastercard",
      badge: "Payment Method",
      desc: "An active debit or credit card that supports international online payments. This card is used for Amazon seller account fees."
    }
  ];

  const supportedCountries = [
    { name: "Pakistan", flag: "🇵🇰", marketplace: "CNIC or Passport", popular: true },
    { name: "India", flag: "🇮🇳", marketplace: "Aadhaar Card or Passport", popular: true },
    { name: "United States", flag: "🇺🇸", marketplace: "State ID, Driving License, or Passport", popular: true },
    { name: "United Kingdom", flag: "🇬🇧", marketplace: "Valid ID or Passport", popular: true },
    { name: "United Arab Emirates", flag: "🇦🇪", marketplace: "Emirates ID or Passport", popular: true },
    { name: "Saudi Arabia", flag: "🇸🇦", marketplace: "Iqama, National ID, or Passport", popular: true },
    { name: "Canada", flag: "🇨🇦", marketplace: "Government ID or Passport", popular: false },
    { name: "Qatar & Oman", flag: "🇶🇦", marketplace: "National ID or Passport", popular: false },
    { name: "Other Countries", flag: "🌍", marketplace: "Valid Government ID or Passport", popular: true }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Document Checking",
      desc: "We review your ID, bank statement, and utility bill to check that your details are clear and match."
    },
    {
      step: "02",
      title: "Bank & Payment Setup",
      desc: "We help you prepare your bank account and payment card for Amazon account registration."
    },
    {
      step: "03",
      title: "Account Registration",
      desc: "We guide you through the Amazon Seller Central registration process and help complete the required tax information."
    },
    {
      step: "04",
      title: "Verification Support",
      desc: "We guide you through Amazon's identity checks and video verification process until you receive an account status update."
    }
  ];

  const faqs = [
    {
      q: "Why do Amazon Seller Accounts get rejected?",
      a: "Amazon may reject applications because of incorrect details, unclear documents, or missing information."
    },
    {
      q: "Can I create a USA Amazon account from Pakistan or India?",
      a: "Yes, sellers from supported countries can apply for a USA Amazon Seller Account if they meet Amazon's registration and verification requirements."
    },
    {
      q: "What if my utility bill is not in my name?",
      a: "You may need another accepted proof of address. Our team can help you understand the available options."
    },
    {
      q: "Do I need a US LLC to create an Amazon Seller Account?",
      a: "Not always. You can apply as an individual or a registered business, depending on your business setup."
    },
    {
      q: "How long does Amazon account verification take?",
      a: "The time can vary depending on your documents and Amazon's verification process."
    }
  ];

  return (
    <div className="bg-[#080503] min-h-screen text-white font-sans selection:bg-[#ff6b35]/30 overflow-x-hidden pb-24">
      
      {/* FIRST HERO SECTION WITH ACCOUNT CREATION 3D BACKGROUND IMAGE */}
      <section className="relative w-full min-h-[auto] sm:min-h-[94vh] flex flex-col justify-between pt-20 sm:pt-28 pb-10 sm:pb-16 overflow-hidden border-b border-white/10 bg-[#040201]">
        
        {/* Top Breadcrumb */}
        <div className="max-w-[1300px] w-full mx-auto px-4 sm:px-8 relative z-10 mb-2 sm:mb-0">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-widest text-white/70 bg-black/50 backdrop-blur-md px-3 sm:px-3.5 py-1.5 rounded-full border border-white/10">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white transition">Services</Link>
            <span>/</span>
            <span className="text-[#ff6b35] font-semibold">Amazon Account Creation</span>
          </div>
        </div>

        {/* 3D Visual: Dedicated showcase on mobile (complete ACCOUNT CREATION 3D art visible), full-bleed background on desktop */}
        <div className="relative sm:absolute inset-x-0 top-0 sm:top-14 sm:bottom-0 z-0 w-full h-[220px] xs:h-[260px] sm:h-auto my-2 sm:my-0">
          <Image
            src="/account-creation-bg.jpg"
            alt="Amazon Account Creation"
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
                <span>Verified Amazon Seller Account Setup</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                Amazon Seller Central <br className="hidden xs:inline" />
                <span className="text-[#ff6b35]">Account Creation & Verification</span>
              </h1>
            </div>

            {/* Right Side: Easy Wording + CTA Buttons */}
            <div className="max-w-md space-y-4 text-left md:text-right flex flex-col items-start md:items-end">
              <p className="text-white/85 text-xs sm:text-base leading-relaxed drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]">
                We create and verify your Amazon Seller account safely from start to finish—checking your ID, utility bill, bank statement, and tax interview so your account gets approved without issues.
              </p>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <Link
                  href={`https://wa.me/923142573033?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#ff6b35] hover:bg-[#ea5c2b] text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-lg shadow-[#ff6b35]/30 transition hover:scale-105"
                >
                  <span>Start Account Setup</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </Link>
                <a
                  href="#required-documents"
                  className="px-5 py-3.5 rounded-full bg-black/55 backdrop-blur-md hover:bg-white/10 text-white font-semibold text-xs sm:text-sm border border-white/15 transition-colors"
                >
                  Document Checklist
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      <div className="max-w-[1300px] mx-auto px-4 sm:px-8 relative z-10 pt-12">

        {/* Section 1: Necessary Documents (User Specification) */}
        <div id="required-documents" className="pt-10 pb-20 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-widest text-[#ff6b35] font-bold block mb-2">Required Documents</span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-3">
              Documents Required for Amazon Account Approval
            </h2>
            <p className="text-white/60 text-sm sm:text-base">
              To create an Amazon Seller Account, you need a few important documents. Our team helps you check and prepare your documents before submitting them to Amazon.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {requiredDocuments.map((doc) => {
              const IconComp = doc.icon;
              return (
                <div
                  key={doc.num}
                  className="bg-[#120703]/90 backdrop-blur-xl border border-white/10 hover:border-[#ff6b35]/50 rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 relative group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-instrument italic text-2xl font-bold text-[#ff6b35]">
                        {doc.num}.
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-white/50 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10">
                        {doc.badge}
                      </span>
                    </div>

                    <div className="w-12 h-12 rounded-2xl bg-[#ff6b35]/10 border border-[#ff6b35]/20 flex items-center justify-center text-[#ff6b35] mb-4 group-hover:scale-110 transition-transform">
                      <IconComp className="w-6 h-6" />
                    </div>

                    <h3 className="text-xl font-bold text-white tracking-tight mb-2">
                      {doc.title}
                    </h3>

                    <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-4 whitespace-pre-line">
                      {doc.desc}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-[#ff6b35] font-semibold border-t border-white/10 pt-4">
                    <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                    <span>Checked by AmazonFast Team</span>
                  </div>
                </div>
              );
            })}

            {/* Reassurance Card */}
            <div className="bg-gradient-to-br from-[#1c0c05] to-[#120703] border border-[#ff6b35]/30 rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-2xl">
              <div>
                <span className="text-xs uppercase tracking-wider font-bold text-[#ff6b35] block mb-2">Our Support</span>
                <h3 className="text-xl font-bold text-white mb-3">Free Document Checking</h3>
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-6">
                  Before submitting your documents to Amazon, let our team check them first. We review your name, address, document quality, and other important details to help avoid common mistakes.
                </p>
              </div>

              <Link
                href={`https://wa.me/923142573033?text=${encodeURIComponent("Hi AmazonFast, please check my documents for Amazon Account Creation.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#ff6b35] text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition hover:bg-[#ff824d]"
              >
                <span>Free Document Check</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Section 2: Supported Countries & Marketplaces */}
        <div className="py-20 border-t border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-widest text-[#ff6b35] font-bold block mb-2">Countries We Support</span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-3">
              Helping Sellers Create Amazon Accounts Worldwide
            </h2>
            <p className="text-white/60 text-sm sm:text-base">
              We help sellers from different countries prepare their documents and apply for Amazon Seller Accounts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {supportedCountries.map((c, idx) => (
              <div 
                key={idx}
                className="bg-[#120703] border border-white/10 hover:border-[#ff6b35]/40 p-5 rounded-2xl flex items-center justify-between transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <span className="text-3xl">{c.flag}</span>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base">{c.name}</h4>
                    <p className="text-white/50 text-xs">{c.marketplace}</p>
                  </div>
                </div>
                {c.popular && (
                  <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded bg-[#ff6b35]/20 text-[#ff6b35] border border-[#ff6b35]/30">
                    High Demand
                  </span>
                )}
              </div>
            ))}
          </div>

          <p className="text-center text-white/45 text-xs sm:text-sm mt-8">
            Document requirements depend on your country and Amazon&apos;s current verification rules.
          </p>
        </div>

        {/* Section 3: 4-Step Approval Roadmap */}
        <div className="py-20 border-t border-white/10">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-widest text-[#ff6b35] font-bold block mb-2">Our Account Approval Process</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">How We Help You Create Your Amazon Account</h2>
            <p className="text-white/60 text-sm">Our team guides you through each step to make the account creation process simple and smooth.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((s, idx) => (
              <div key={idx} className="bg-[#120703] border border-white/10 p-6 rounded-2xl relative">
                <span className="font-instrument italic text-3xl font-bold text-[#ff6b35] block mb-3">{s.step}.</span>
                <h4 className="font-bold text-white text-base mb-2">{s.title}</h4>
                <p className="text-white/60 text-xs leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Package Card */}
        <div className="py-16 border-t border-white/10">
          <div className="max-w-2xl mx-auto bg-gradient-to-br from-[#170a04] via-[#120703] to-[#170a04] border border-[#ff6b35]/40 rounded-3xl p-6 sm:p-12 text-center relative overflow-hidden shadow-2xl">
            <div className="inline-block px-3.5 py-1 rounded-full bg-[#ff6b35] text-black text-xs font-bold uppercase tracking-wider mb-4">
              Amazon Seller Account Creation Service
            </div>
            
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-4">
              Let Us Help You Set Up Your Amazon Seller Account
            </h2>

            <p className="text-white/70 text-sm sm:text-base max-w-md mx-auto mb-6">
              We provide complete support to help you prepare and register your Amazon Seller Account.
            </p>

            <span className="text-xs font-bold uppercase tracking-wider text-white/50 block mb-4">
              Our Service Includes:
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto mb-8 text-left text-xs sm:text-sm text-white/80">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#ff6b35] shrink-0 stroke-[3]" />
                <span>Document Checking</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#ff6b35] shrink-0 stroke-[3]" />
                <span>Bank Statement Review</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#ff6b35] shrink-0 stroke-[3]" />
                <span>Seller Account Registration</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#ff6b35] shrink-0 stroke-[3]" />
                <span>Tax Information Assistance</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#ff6b35] shrink-0 stroke-[3]" />
                <span>Video Verification Guidance</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#ff6b35] shrink-0 stroke-[3]" />
                <span>Account Setup Support</span>
              </div>
            </div>

            <Link
              href={`https://wa.me/923142573033?text=${encodeURIComponent(whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-9 py-4 rounded-xl bg-[#ff6b35] hover:bg-[#ff824d] text-black font-bold text-base transition-all shadow-[0_0_30px_rgba(255,107,53,0.4)] hover:scale-105"
            >
              Get Started on WhatsApp
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
          </div>
        </div>

        {/* Section 5: FAQs */}
        <div className="py-16 border-t border-white/10">
          <div className="max-w-xl mx-auto text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Frequently Asked Questions</h2>
            <p className="text-white/60 text-sm">Clear answers about creating and passing Amazon verification.</p>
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
