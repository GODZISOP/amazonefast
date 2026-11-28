"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

export default function ClientLayoutManager({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Ensure that every page navigation always starts cleanly at the very top (0, 0)
  // Prevents mobile browsers from retaining previous page scroll offset (which jumped straight to footer)
  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }

      const scrollToTop = () => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        if (document.documentElement) document.documentElement.scrollTop = 0;
        if (document.body) document.body.scrollTop = 0;
      };

      scrollToTop();
      const rId = requestAnimationFrame(scrollToTop);
      const t1 = setTimeout(scrollToTop, 25);
      const t2 = setTimeout(scrollToTop, 80);

      return () => {
        cancelAnimationFrame(rId);
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [pathname]);

  // Hide the Navbar, Footer, and Chatbot on Portal, Admin, and Login pages
  const isDashboard = pathname?.startsWith("/portal") || pathname?.startsWith("/admin-portal") || pathname?.startsWith("/login");

  if (isDashboard) {
    return <main className="flex-1">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <Chatbot />
    </>
  );
}
