"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export const servicesList = [
  { name: "Amazon Account Creation", slug: "amazon-account-creation" },
  { name: "Amazon PPC Advertising", slug: "amazon-ppc-advertising" },
  { name: "Product Hunting & Sourcing", slug: "product-hunting" }
];

export const bankAccountsList = [
  { name: "Payoneer Setup", slug: "payoneer-wallet" },
  { name: "Wise Setup", slug: "wise-wallet" },
  { name: "Airwallex Setup", slug: "airwallex-wallet" },
  { name: "Stripe Setup", slug: "stripe-setup" }
];

export const physicalBankList = [
  { name: "Chase Bank", slug: "chase-bank" },
  { name: "Bank of America", slug: "bank-of-america" }
];

export const llcFormationList = [
  { name: "Wyoming LLC", slug: "wyoming-llc" },
  { name: "Florida LLC", slug: "florida-llc" },
  { name: "Texas LLC", slug: "texas-llc" }
];

export const accountManagementList = [
  { name: "Wholesale Account Management", slug: "amazon-wholesale-fba" },
  { name: "Private Label Account Management", slug: "amazon-private-label" }
];

export const privateLabelSubList = [
  { name: "A+ Content & EBC", slug: "a-content-ebc" },
  { name: "Amazon PPC Advertising", slug: "amazon-ppc-advertising" },
  { name: "Product Hunting & Sourcing", slug: "product-hunting" }
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isMobileBankCreationOpen, setIsMobileBankCreationOpen] = useState(false);
  const [isMobilePhysicalBankOpen, setIsMobilePhysicalBankOpen] = useState(false);
  const [isMobileLLCOpen, setIsMobileLLCOpen] = useState(false);
  const [isMobileWholesaleOpen, setIsMobileWholesaleOpen] = useState(false);
  const [isMobilePrivateLabelOpen, setIsMobilePrivateLabelOpen] = useState(false);
  const [desktopActiveDropdown, setDesktopActiveDropdown] = useState<"bank" | "llc" | "wholesale" | null>(null);
  const [isDesktopPhysicalBankOpen, setIsDesktopPhysicalBankOpen] = useState(false);
  const [isDesktopPrivateLabelOpen, setIsDesktopPrivateLabelOpen] = useState(false);
  const [isDesktopServicesOpen, setIsDesktopServicesOpen] = useState(false);
  const servicesMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesMenuRef.current && !servicesMenuRef.current.contains(event.target as Node)) {
        setIsDesktopServicesOpen(false);
        setDesktopActiveDropdown(null);
        setIsDesktopPhysicalBankOpen(false);
        setIsDesktopPrivateLabelOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed z-[100] w-full top-0 left-0 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-[1400px] mx-auto w-full px-4 sm:px-8 py-3 sm:py-4 flex justify-between items-center relative">
        {/* Left: Logo */}
        <div className="flex items-center shrink-0 lg:w-[180px] xl:w-[220px]">
          <a href="/" className="flex items-center shrink-0">
            <Image src="/amazon-fast-logo.png" alt="AmazonFast Logo" width={180} height={50} className="object-contain h-8 sm:h-11 w-auto" style={{ filter: "drop-shadow(0 0 15px rgba(255,107,53,0.8))" }} priority />
          </a>
        </div>

        {/* Center Pill Navbar (Mathematically Centered Across All Laptops and Desktops) */}
        <nav className="hidden lg:flex items-center absolute left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md rounded-full p-1.5 border border-white/20 whitespace-nowrap shadow-lg">
          <Link href="/" className="bg-white text-black px-4 xl:px-6 py-1.5 xl:py-2 rounded-full text-xs xl:text-sm font-medium transition">Home</Link>
          <Link href="/about" className="text-white/80 hover:text-white px-4 xl:px-6 py-1.5 xl:py-2 rounded-full text-xs xl:text-sm font-medium transition">About Us</Link>
          
          {/* Services Dropdown */}
          <div 
            ref={servicesMenuRef}
            className="relative"
          >
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setIsDesktopServicesOpen(!isDesktopServicesOpen);
              }}
              className={`flex items-center gap-1.5 px-4 xl:px-6 py-1.5 xl:py-2 rounded-full text-xs xl:text-sm font-medium transition cursor-pointer ${isDesktopServicesOpen ? "text-white bg-white/10" : "text-white/80 hover:text-white"}`}
            >
              Services
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-200 ${isDesktopServicesOpen ? "rotate-180 text-[#ff6b35]" : "opacity-70"}`}><path d="m6 9 6 6 6-6"/></svg>
            </button>
            
            <div 
              className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200 z-50 ${isDesktopServicesOpen ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none"}`}
            >
              {/* Invisible Hover Bridge connecting navbar pill to dropdown */}
              <div className="absolute -top-4 left-0 right-0 h-5 pointer-events-auto" />

              <div 
                className="bg-[#111111]/98 backdrop-blur-xl border border-white/10 rounded-2xl p-4 w-[620px] max-w-[calc(100vw-32px)] shadow-2xl relative"
              >
              <div 
                className="grid grid-cols-2 gap-4"
              >

                {/* Column 1: Items 1 to 4 */}
                <div className="flex flex-col gap-0.5">
                  {/* 1. Amazon Account Creation */}
                  <Link 
                    href="/services/amazon-account-creation" 
                    className="text-white/70 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap flex items-center justify-between group/link"
                  >
                    <span>Amazon Account Creation</span>
                    <ArrowUpRight size={14} className="opacity-0 group-hover/link:opacity-100 transition-opacity text-[#ff6b35]" />
                  </Link>

                  {/* 2. Bank Account Creation Dropdown */}
                  <div
                    className="relative"
                    onMouseEnter={() => setDesktopActiveDropdown("bank")}
                    onMouseLeave={() => {
                      setDesktopActiveDropdown(null);
                      setIsDesktopPhysicalBankOpen(false);
                    }}
                  >
                    <div className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${desktopActiveDropdown === "bank" ? "text-white bg-white/10" : "text-white/70 hover:text-white hover:bg-white/10"}`}>
                      <Link href="/services/payoneer-wallet" className="flex-1">
                        Bank Account Creation
                      </Link>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setDesktopActiveDropdown("bank");
                        }}
                        className="p-0.5 hover:text-[#ff6b35] transition-colors"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-200 ${desktopActiveDropdown === "bank" ? "rotate-180 text-[#ff6b35]" : "opacity-70"}`}><path d="m6 9 6 6 6-6"/></svg>
                      </button>
                    </div>

                    {desktopActiveDropdown === "bank" && (
                      <div className="absolute left-0 top-full w-full pt-1 z-[60]">
                        <div className="bg-[#161616] border border-white/10 rounded-xl p-1.5 flex flex-col gap-0.5 shadow-2xl">
                          <Link href="/services/payoneer-wallet" className="text-white/70 hover:text-white hover:bg-white/10 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between group/sub">
                            <span>Payoneer Setup</span>
                            <ArrowUpRight size={12} className="opacity-0 group-hover/sub:opacity-100 transition-opacity text-[#ff6b35]" />
                          </Link>
                          <Link href="/services/wise-wallet" className="text-white/70 hover:text-white hover:bg-white/10 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between group/sub">
                            <span>Wise Setup</span>
                            <ArrowUpRight size={12} className="opacity-0 group-hover/sub:opacity-100 transition-opacity text-[#ff6b35]" />
                          </Link>
                          <Link href="/services/airwallex-wallet" className="text-white/70 hover:text-white hover:bg-white/10 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between group/sub">
                            <span>Airwallex Setup</span>
                            <ArrowUpRight size={12} className="opacity-0 group-hover/sub:opacity-100 transition-opacity text-[#ff6b35]" />
                          </Link>
                          <Link href="/services/stripe-setup" className="text-white/70 hover:text-white hover:bg-white/10 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between group/sub">
                            <span>Stripe Setup</span>
                            <ArrowUpRight size={12} className="opacity-0 group-hover/sub:opacity-100 transition-opacity text-[#ff6b35]" />
                          </Link>

                          <div className="w-full h-px bg-white/10 my-0.5"></div>

                          {/* Physical Bank */}
                          <div
                            className="relative"
                            onMouseEnter={() => setIsDesktopPhysicalBankOpen(true)}
                            onMouseLeave={() => setIsDesktopPhysicalBankOpen(false)}
                          >
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setIsDesktopPhysicalBankOpen(true);
                              }}
                              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${isDesktopPhysicalBankOpen ? 'text-white bg-white/10' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
                            >
                              <span>Physical Bank</span>
                              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-200 ${isDesktopPhysicalBankOpen ? 'rotate-180 text-[#ff6b35]' : 'opacity-70'}`}><path d="m6 9 6 6 6-6"/></svg>
                            </button>

                            {isDesktopPhysicalBankOpen && (
                              <div className="bg-white/[0.04] border border-white/10 rounded-xl p-1 flex flex-col gap-0.5 ml-2 mt-1 mb-1">
                                <Link href="/services/chase-bank" className="text-white/70 hover:text-white hover:bg-white/10 px-2 py-1 rounded-md text-[11px] font-medium transition-colors flex items-center justify-between group/subPhys">
                                  <span>Chase Bank</span>
                                  <ArrowUpRight size={11} className="opacity-0 group-hover/subPhys:opacity-100 transition-opacity text-[#ff6b35]" />
                                </Link>
                                <Link href="/services/bank-of-america" className="text-white/70 hover:text-white hover:bg-white/10 px-2 py-1 rounded-md text-[11px] font-medium transition-colors flex items-center justify-between group/subPhys">
                                  <span>Bank of America</span>
                                  <ArrowUpRight size={11} className="opacity-0 group-hover/subPhys:opacity-100 transition-opacity text-[#ff6b35]" />
                                </Link>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 3. LLC Formation Dropdown */}
                  <div
                    className="relative"
                    onMouseEnter={() => setDesktopActiveDropdown("llc")}
                    onMouseLeave={() => setDesktopActiveDropdown(null)}
                  >
                    <div className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${desktopActiveDropdown === "llc" ? "text-white bg-white/10" : "text-white/70 hover:text-white hover:bg-white/10"}`}>
                      <Link href="/services/llc-formation" className="flex-1">
                        LLC Formation
                      </Link>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setDesktopActiveDropdown("llc");
                        }}
                        className="p-0.5 hover:text-[#ff6b35] transition-colors"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-200 ${desktopActiveDropdown === "llc" ? "rotate-180 text-[#ff6b35]" : "opacity-70"}`}><path d="m6 9 6 6 6-6"/></svg>
                      </button>
                    </div>

                    {desktopActiveDropdown === "llc" && (
                      <div className="absolute left-0 top-full w-full pt-1 z-[60]">
                        <div className="bg-[#161616] border border-white/10 rounded-xl p-1.5 flex flex-col gap-0.5 shadow-2xl">
                          <Link href="/services/llc-formation" className="text-[#ff6b35] hover:bg-white/10 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center justify-between group/sub">
                            <span>Overview & All States</span>
                            <ArrowUpRight size={12} className="opacity-100 text-[#ff6b35]" />
                          </Link>
                          <Link href="/services/wyoming-llc" className="text-white/70 hover:text-white hover:bg-white/10 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between group/sub">
                            <span>Wyoming LLC</span>
                            <ArrowUpRight size={12} className="opacity-0 group-hover/sub:opacity-100 transition-opacity text-[#ff6b35]" />
                          </Link>
                          <Link href="/services/florida-llc" className="text-white/70 hover:text-white hover:bg-white/10 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between group/sub">
                            <span>Florida LLC</span>
                            <ArrowUpRight size={12} className="opacity-0 group-hover/sub:opacity-100 transition-opacity text-[#ff6b35]" />
                          </Link>
                          <Link href="/services/texas-llc" className="text-white/70 hover:text-white hover:bg-white/10 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between group/sub">
                            <span>Texas LLC</span>
                            <ArrowUpRight size={12} className="opacity-0 group-hover/sub:opacity-100 transition-opacity text-[#ff6b35]" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>

                </div>

                {/* Column 2: Management & Brand Services */}
                <div className="flex flex-col gap-0.5">
                  {/* 4. Account Management Dropdown */}
                  <div
                    className="relative"
                    onMouseEnter={() => setDesktopActiveDropdown("wholesale")}
                    onMouseLeave={() => {
                      setDesktopActiveDropdown(null);
                      setIsDesktopPrivateLabelOpen(false);
                    }}
                  >
                    <div className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${desktopActiveDropdown === "wholesale" ? "text-white bg-white/10" : "text-white/70 hover:text-white hover:bg-white/10"}`}>
                      <Link
                        href="/services/amazon-wholesale-fba"
                        onClick={() => {
                          setIsDesktopServicesOpen(false);
                          setDesktopActiveDropdown(null);
                          setIsDesktopPrivateLabelOpen(false);
                        }}
                        className="flex-1"
                      >
                        Account Management
                      </Link>
                      <button
                        type="button"
                        aria-label="Toggle Account Management submenu"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setDesktopActiveDropdown((prev) => (prev === "wholesale" ? null : "wholesale"));
                        }}
                        className="p-0.5 hover:text-[#ff6b35] transition-colors cursor-pointer"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-200 ${desktopActiveDropdown === "wholesale" ? "rotate-180 text-[#ff6b35]" : "opacity-70"}`}><path d="m6 9 6 6 6-6"/></svg>
                      </button>
                    </div>

                    {desktopActiveDropdown === "wholesale" && (
                      <div className="absolute left-0 top-full w-full pt-1 z-[60]">
                        <div className="bg-[#161616] border border-white/10 rounded-xl p-1.5 flex flex-col gap-0.5 shadow-2xl">
                          <Link
                            href="/services/amazon-wholesale-fba"
                            onClick={() => {
                              setIsDesktopServicesOpen(false);
                              setDesktopActiveDropdown(null);
                              setIsDesktopPrivateLabelOpen(false);
                            }}
                            className="text-white/70 hover:text-white hover:bg-white/10 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between group/sub"
                          >
                            <span>Wholesale Account Management</span>
                            <ArrowUpRight size={12} className="opacity-0 group-hover/sub:opacity-100 transition-opacity text-[#ff6b35]" />
                          </Link>

                          <div className="w-full h-px bg-white/10 my-0.5"></div>

                          {/* Private Label Management Nested Dropdown */}
                          <div
                            className="relative"
                            onMouseEnter={() => setIsDesktopPrivateLabelOpen(true)}
                            onMouseLeave={() => setIsDesktopPrivateLabelOpen(false)}
                          >
                            <div
                              className={`w-full px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${isDesktopPrivateLabelOpen ? "text-white bg-white/10" : "text-white/70 hover:text-white hover:bg-white/10"}`}
                            >
                              <Link
                                href="/services/amazon-private-label"
                                onClick={() => {
                                  setIsDesktopServicesOpen(false);
                                  setDesktopActiveDropdown(null);
                                  setIsDesktopPrivateLabelOpen(false);
                                }}
                                className="flex-1"
                              >
                                Private Label Management
                              </Link>
                              <button
                                type="button"
                                aria-label="Toggle Private Label services"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setIsDesktopPrivateLabelOpen((prev) => !prev);
                                }}
                                className="p-0.5 hover:text-[#ff6b35] transition-colors cursor-pointer"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-200 ${isDesktopPrivateLabelOpen ? "rotate-180 text-[#ff6b35]" : "opacity-70"}`}><path d="m6 9 6 6 6-6"/></svg>
                              </button>
                            </div>

                            {isDesktopPrivateLabelOpen && (
                              <div className="bg-white/[0.04] border border-white/10 rounded-xl p-1 flex flex-col gap-0.5 ml-2 mt-1 mb-1">
                                {privateLabelSubList.map((service) => (
                                  <Link
                                    key={service.slug}
                                    href={`/services/${service.slug}`}
                                    onClick={() => {
                                      setIsDesktopServicesOpen(false);
                                      setDesktopActiveDropdown(null);
                                      setIsDesktopPrivateLabelOpen(false);
                                    }}
                                    className="text-white/70 hover:text-white hover:bg-white/10 px-2 py-1 rounded-md text-[11px] font-medium transition-colors flex items-center justify-between group/subPL"
                                  >
                                    <span>{service.name}</span>
                                    <ArrowUpRight size={11} className="opacity-0 group-hover/subPL:opacity-100 transition-opacity text-[#ff6b35]" />
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 5. Brand Approvals */}
                  <Link 
                    href="/services/brand-approvals" 
                    onClick={() => setIsDesktopServicesOpen(false)}
                    className="text-white/70 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap flex items-center justify-between group/link"
                  >
                    <span>Brand Approval</span>
                    <ArrowUpRight size={14} className="opacity-0 group-hover/link:opacity-100 transition-opacity text-[#ff6b35]" />
                  </Link>

                  {/* 6. Trademark & Brand Registry */}
                  <Link 
                    href="/services/trademark-brand-registry" 
                    onClick={() => setIsDesktopServicesOpen(false)}
                    className="text-white/70 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap flex items-center justify-between group/link"
                  >
                    <span>Trademark & Brand Registry</span>
                    <ArrowUpRight size={14} className="opacity-0 group-hover/link:opacity-100 transition-opacity text-[#ff6b35]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Link href="/privacy-policy" className="text-white/80 hover:text-white px-4 xl:px-6 py-1.5 xl:py-2 rounded-full text-xs xl:text-sm font-medium transition">Privacy Policy</Link>
        <Link href="/contact-us" className="bg-[#ff6b35] text-white hover:bg-[#e85c2b] px-4 xl:px-6 py-1.5 xl:py-2 rounded-full text-xs xl:text-sm font-medium transition ml-1.5">Contact Us</Link>
      </nav>

      {/* Right Actions / Balancing Box */}
      <div className="flex items-center justify-end shrink-0 lg:w-[180px] sm:lg:w-[220px]">
        {/* Mobile Hamburger Menu */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition z-50 shrink-0"
        >
          {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      </div>
      
      {/* Mobile Menu Dropdown */}
      <motion.div 
        initial={false}
        animate={{ 
          height: isMobileMenuOpen ? 'calc(100vh - 88px)' : 0, 
          opacity: isMobileMenuOpen ? 1 : 0 
        }}
        className={`absolute top-full left-0 w-full overflow-hidden bg-[#0a0a0a]/98 backdrop-blur-3xl border-t border-white/5 lg:hidden flex flex-col ${
          isMobileMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div className="flex flex-col p-6 gap-6 mt-2 overflow-y-auto max-h-[calc(100vh-200px)]">
          {[
            { name: 'Home', href: '/' },
            { name: 'About', href: '/about' },
            { name: 'Contact Us', href: '/contact-us' }
          ].map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: isMobileMenuOpen ? 1 : 0, y: isMobileMenuOpen ? 0 : 10 }}
              transition={{ delay: isMobileMenuOpen ? i * 0.1 : 0, duration: 0.3 }}
              className="flex flex-col"
            >
              <Link href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-semibold text-white hover:text-[#ff6b35] transition flex items-center justify-between group">
                {item.name}
                <ArrowUpRight className="text-white/20 group-hover:text-[#ff6b35] transition-colors" size={24} />
              </Link>
            </motion.div>
          ))}
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isMobileMenuOpen ? 1 : 0, y: isMobileMenuOpen ? 0 : 10 }}
            transition={{ delay: 0.2, duration: 0.3 }}
            className="flex flex-col"
          >
            <button 
              onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
              className="text-2xl font-semibold text-white hover:text-[#ff6b35] transition flex items-center justify-between w-full text-left"
            >
              Services
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`text-white/20 transition-transform duration-300 ${isMobileServicesOpen ? 'rotate-180' : ''}`}><path d="m6 9 6 6 6-6"/></svg>
            </button>
            
            {/* Mobile Submenu */}
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ 
                height: isMobileServicesOpen ? 'auto' : 0,
                opacity: isMobileServicesOpen ? 1 : 0,
                marginTop: isMobileServicesOpen ? 16 : 0
              }}
              className="overflow-hidden flex flex-col gap-3 pl-3 border-l-2 border-white/10"
            >
              {/* 1. Amazon Account Creation */}
              <Link 
                href="/services/amazon-account-creation" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="text-white/80 hover:text-[#ff6b35] text-base font-medium transition-colors py-1 flex items-center justify-between group"
              >
                <span>Amazon Account Creation</span>
                <ArrowUpRight size={14} className="text-white/30 group-hover:text-[#ff6b35] transition-colors" />
              </Link>

              {/* 2. Mobile Bank Account Creation */}
              <div className="flex items-center justify-between py-1">
                <Link
                  href="/services/payoneer-wallet"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white/80 hover:text-[#ff6b35] text-base font-medium transition-colors flex-1"
                >
                  Bank Account Creation
                </Link>
                <button 
                  type="button"
                  aria-label="Toggle bank accounts"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMobileBankCreationOpen(!isMobileBankCreationOpen);
                  }}
                  className="p-2 -mr-2 text-white/60 hover:text-[#ff6b35] transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${isMobileBankCreationOpen ? 'rotate-180 text-[#ff6b35]' : ''}`}><path d="m6 9 6 6 6-6"/></svg>
                </button>
              </div>
              
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ 
                  height: isMobileBankCreationOpen ? 'auto' : 0,
                  opacity: isMobileBankCreationOpen ? 1 : 0,
                  marginTop: isMobileBankCreationOpen ? 4 : 0
                }}
                className="overflow-hidden flex flex-col gap-2 pl-3 border-l border-white/10"
              >
                <Link href="/services/payoneer-wallet" onClick={() => setIsMobileMenuOpen(false)} className="text-[#ff6b35] font-semibold text-sm transition-colors py-1">
                  ★ Overview & Digital Wallets
                </Link>
                {bankAccountsList.map((service) => (
                  <Link key={service.slug} href={`/services/${service.slug}`} onClick={() => setIsMobileMenuOpen(false)} className="text-white/60 hover:text-[#ff6b35] text-sm font-medium transition-colors py-1">
                    {service.name}
                  </Link>
                ))}

                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMobilePhysicalBankOpen(!isMobilePhysicalBankOpen);
                  }}
                  className="text-white/60 hover:text-white text-sm font-medium transition-colors flex items-center justify-between text-left py-1 mt-1 border-t border-white/10 pt-2"
                >
                  Physical Bank
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${isMobilePhysicalBankOpen ? 'rotate-180 text-[#ff6b35]' : ''}`}><path d="m6 9 6 6 6-6"/></svg>
                </button>
                
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ 
                    height: isMobilePhysicalBankOpen ? 'auto' : 0,
                    opacity: isMobilePhysicalBankOpen ? 1 : 0,
                    marginTop: isMobilePhysicalBankOpen ? 4 : 0
                  }}
                  className="overflow-hidden flex flex-col gap-2 pl-3 border-l border-white/10"
                >
                  {physicalBankList.map((service) => (
                    <Link key={service.slug} href={`/services/${service.slug}`} onClick={() => setIsMobileMenuOpen(false)} className="text-white/40 hover:text-[#ff6b35] text-sm font-medium transition-colors py-1">
                      {service.name}
                    </Link>
                  ))}
                </motion.div>
              </motion.div>

              {/* 3. Mobile LLC Formation Dropdown */}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMobileLLCOpen(!isMobileLLCOpen);
                }}
                className="text-white/80 hover:text-[#ff6b35] text-base font-medium transition-colors flex items-center justify-between text-left py-1"
              >
                <span>LLC Formation</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${isMobileLLCOpen ? 'rotate-180 text-[#ff6b35]' : ''}`}><path d="m6 9 6 6 6-6"/></svg>
              </button>
              
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ 
                  height: isMobileLLCOpen ? 'auto' : 0,
                  opacity: isMobileLLCOpen ? 1 : 0,
                  marginTop: isMobileLLCOpen ? 4 : 0
                }}
                className="overflow-hidden flex flex-col gap-2 pl-3 border-l border-white/10"
              >
                <Link href="/services/llc-formation" onClick={() => setIsMobileMenuOpen(false)} className="text-[#ff6b35] font-semibold text-sm transition-colors py-1">
                  ★ Overview & All States
                </Link>
                {llcFormationList.map((service) => (
                  <Link key={service.slug} href={`/services/${service.slug}`} onClick={() => setIsMobileMenuOpen(false)} className="text-white/60 hover:text-[#ff6b35] text-sm font-medium transition-colors py-1">
                    {service.name}
                  </Link>
                ))}
              </motion.div>

              {/* 4. Account Management Dropdown */}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMobileWholesaleOpen(!isMobileWholesaleOpen);
                }}
                className="text-white/80 hover:text-[#ff6b35] text-base font-medium transition-colors flex items-center justify-between text-left py-1"
              >
                <span>Account Management</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${isMobileWholesaleOpen ? 'rotate-180 text-[#ff6b35]' : ''}`}><path d="m6 9 6 6 6-6"/></svg>
              </button>
              
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ 
                  height: isMobileWholesaleOpen ? 'auto' : 0,
                  opacity: isMobileWholesaleOpen ? 1 : 0,
                  marginTop: isMobileWholesaleOpen ? 4 : 0
                }}
                className="overflow-hidden flex flex-col gap-2 pl-3 border-l border-white/10"
              >
                <Link
                  href="/services/amazon-wholesale-fba"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white/60 hover:text-[#ff6b35] text-sm font-medium transition-colors py-1 flex items-center justify-between"
                >
                  <span>Wholesale Account Management</span>
                  <ArrowUpRight size={14} className="text-[#ff6b35]" />
                </Link>

                {/* Mobile Private Label Nested Dropdown */}
                <div className="flex items-center justify-between mt-1 border-t border-white/10 pt-2">
                  <Link
                    href="/services/amazon-private-label"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex-1 text-white/60 hover:text-[#ff6b35] text-sm font-medium transition-colors py-1"
                  >
                    Private Label Management
                  </Link>
                  <button
                    type="button"
                    aria-label="Toggle Private Label services"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsMobilePrivateLabelOpen(!isMobilePrivateLabelOpen);
                    }}
                    className="p-1.5 text-white/60 hover:text-white transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${isMobilePrivateLabelOpen ? 'rotate-180 text-[#ff6b35]' : ''}`}><path d="m6 9 6 6 6-6"/></svg>
                  </button>
                </div>

                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: isMobilePrivateLabelOpen ? 'auto' : 0,
                    opacity: isMobilePrivateLabelOpen ? 1 : 0,
                    marginTop: isMobilePrivateLabelOpen ? 4 : 0
                  }}
                  className="overflow-hidden flex flex-col gap-2 pl-3 border-l border-white/10"
                >
                  {privateLabelSubList.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-white/50 hover:text-[#ff6b35] text-sm font-medium transition-colors py-1 flex items-center justify-between"
                    >
                      <span>{service.name}</span>
                      <ArrowUpRight size={13} className="text-white/30" />
                    </Link>
                  ))}
                </motion.div>
              </motion.div>

              {/* 5. Brand Approval */}
              <Link 
                href="/services/brand-approvals" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="text-white/80 hover:text-[#ff6b35] text-base font-medium transition-colors py-1 flex items-center justify-between group"
              >
                <span>Brand Approval</span>
                <ArrowUpRight size={14} className="text-white/30 group-hover:text-[#ff6b35] transition-colors" />
              </Link>

              {/* 6. Trademark & Brand Registry */}
              <Link 
                href="/services/trademark-brand-registry" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="text-white/80 hover:text-[#ff6b35] text-base font-medium transition-colors py-1 flex items-center justify-between group"
              >
                <span>Trademark & Brand Registry</span>
                <ArrowUpRight size={14} className="text-white/30 group-hover:text-[#ff6b35] transition-colors" />
              </Link>

              </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isMobileMenuOpen ? 1 : 0, y: isMobileMenuOpen ? 0 : 10 }}
            transition={{ delay: 0.3, duration: 0.3 }}
          >
            <Link href="/privacy-policy" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-semibold text-white hover:text-[#ff6b35] transition flex items-center justify-between group">
              Privacy Policy
              <ArrowUpRight className="text-white/20 group-hover:text-[#ff6b35] transition-colors" size={24} />
            </Link>
          </motion.div>
        </div>
        
        {/* Mobile Menu Footer CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: isMobileMenuOpen ? 1 : 0 }}
          transition={{ delay: 0.4 }}
          className="mt-auto p-6 border-t border-white/10 bg-[#0a0a0a]"
        >
          <Link href="/contact-us" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-center bg-[#ff6b35] hover:bg-[#e85c2b] text-white transition-colors py-3.5 rounded-full font-bold tracking-wide text-base shadow-lg shadow-[#ff6b35]/25">
            Contact Us
          </Link>
        </motion.div>
      </motion.div>
    </header>
  );
}