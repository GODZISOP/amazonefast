"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type MediaMode = "video" | "image";

// All media is local and matches the AmazonFast dark + orange theme
const MODES = {
  video: {
    bg: "/homepage-hero.png",
    media: "/hero-background.mp4",
    poster: "/theme-gradient.png",
    lines: ["Grow Your", "Amazon Business"],
    overlayStart: 0.42,
    overlayDrop: 0.26,
    label: "Video",
    intro:
      "We help you start and grow your Amazon business step by step. From account setup to daily store work, our team handles the hard parts so you can focus on selling.",
    intro2:
      "Whether you want to sell wholesale or build your own private label brand, we guide you with simple steps, clear reports and real support.",
  },
  image: {
    bg: "/section2-highres.jpg",
    media: "/theme-gradient.png",
    poster: "",
    lines: ["Start Your", "Amazon Account"],
    overlayStart: 0.5,
    overlayDrop: 0.28,
    label: "Image",
    intro:
      "A strong Amazon business starts with a safe seller account. We create and verify your account the right way, so it stays healthy from day one.",
    intro2:
      "After that, we help with your USA LLC, bank or wallet setup, brand approvals and listings, all in one place.",
  },
} as const;

const ORANGE = "#ff6b35";

/**
 * Wheel / touch driven expand hero.
 * Zero-lag GPU rendering: the media container keeps its max size and expands
 * smoothly via `clip-path: inset(...)` + `transform: translate3d(...)`, avoiding
 * layout reflows and video-surface reallocations during scroll.
 */
export default function ScrollExpandHero() {
  const [mode, setMode] = useState<MediaMode>("video");

  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLHeadingElement>(null);
  const line2Ref = useRef<HTMLHeadingElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);

  const modeRef = useRef<MediaMode>("video");
  const targetRef = useRef(0);
  const shownRef = useRef(0);
  const lastDrawnRef = useRef(-1);
  const engagedRef = useRef(false);
  const snapYRef = useRef(0);
  const touchYRef = useRef<number | null>(null);
  const dimsRef = useRef({ vw: 1440, vh: 900, mobile: false, wMax: 1368, hMax: 765 });

  useEffect(() => {
    modeRef.current = mode;
    lastDrawnRef.current = -1;
  }, [mode]);

  useEffect(() => {
    let raf = 0;

    const measure = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw < 768;
      const wMax = Math.min(vw * 0.95, mobile ? 950 : 1550);
      const hMax = Math.min(vh * 0.85, mobile ? 600 : 800);
      dimsRef.current = { vw, vh, mobile, wMax, hMax };
      if (frameRef.current) {
        frameRef.current.style.width = `${wMax}px`;
        frameRef.current.style.height = `${hMax}px`;
      }
      lastDrawnRef.current = -1;
    };

    const apply = (p: number) => {
      const { vw, vh, mobile, wMax, hMax } = dimsRef.current;
      const cfg = MODES[modeRef.current];

      const wCur = Math.min(vw * 0.95, 300 + p * (mobile ? 650 : 1250));
      const hCur = Math.min(vh * 0.85, 400 + p * (mobile ? 200 : 400));
      const insetX = Math.max(0, (wMax - wCur) * 0.5);
      const insetY = Math.max(0, (hMax - hCur) * 0.5);

      if (frameRef.current) {
        frameRef.current.style.clipPath = `inset(${insetY.toFixed(1)}px ${insetX.toFixed(1)}px round 16px)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${(wCur / 300).toFixed(3)}, ${(hCur / 400).toFixed(3)})`;
      }
      if (overlayRef.current) {
        overlayRef.current.style.opacity = (
          Math.max(0, cfg.overlayStart - p * cfg.overlayDrop)
        ).toFixed(3);
      }
      if (bgRef.current) {
        bgRef.current.style.opacity = (1 - p * 0.6).toFixed(3);
        bgRef.current.style.transform = `translate3d(0,0,0) scale(${(1 + p * 0.05).toFixed(4)})`;
      }
      const travel = p * (mobile ? 180 : 150);
      if (line1Ref.current) {
        line1Ref.current.style.transform = `translate3d(-${travel.toFixed(2)}vw,0,0)`;
      }
      if (line2Ref.current) {
        line2Ref.current.style.transform = `translate3d(${travel.toFixed(2)}vw,0,0)`;
      }
      if (indicatorRef.current) {
        indicatorRef.current.style.transform = `translate3d(-50%, ${(vh / 2 + hCur / 2 + 34).toFixed(1)}px, 0)`;
        indicatorRef.current.style.opacity = p > 0.14 ? "0" : "1";
      }
    };

    measure();

    const tick = () => {
      const diff = targetRef.current - shownRef.current;
      if (Math.abs(diff) > 0.0003) {
        shownRef.current += diff * 0.1;
      } else {
        shownRef.current = targetRef.current;
      }
      if (Math.abs(shownRef.current - lastDrawnRef.current) > 0.0002) {
        lastDrawnRef.current = shownRef.current;
        apply(shownRef.current);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const rectOf = () => sectionRef.current?.getBoundingClientRect();

    const engage = (rectTop: number) => {
      engagedRef.current = true;
      snapYRef.current = window.scrollY + rectTop;
      window.scrollTo(0, snapYRef.current);
    };

    const handleDelta = (delta: number, amount: number): boolean => {
      const rect = rectOf();
      if (!rect) return false;
      const vh = dimsRef.current.vh;

      if (engagedRef.current) {
        const next = targetRef.current + amount;
        if (next >= 1 && delta > 0) {
          targetRef.current = 1;
          engagedRef.current = false;
        } else if (next <= 0 && delta < 0) {
          targetRef.current = 0;
          engagedRef.current = false;
        } else {
          targetRef.current = Math.max(0, Math.min(1, next));
        }
        return true;
      }

      if (delta > 0 && targetRef.current < 1) {
        if (rect.top - delta <= 0 && rect.top > -vh * 0.4) {
          engage(rect.top);
          targetRef.current = Math.min(1, targetRef.current + amount);
          return true;
        }
      } else if (delta < 0 && targetRef.current > 0) {
        if (rect.top - delta >= 0 && rect.top <= vh * 0.5) {
          engage(rect.top);
          targetRef.current = Math.max(0, targetRef.current + amount);
          return true;
        }
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (handleDelta(e.deltaY, e.deltaY * 0.00042)) e.preventDefault();
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length) touchYRef.current = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchYRef.current === null || !e.touches.length) return;
      const y = e.touches[0].clientY;
      const dy = touchYRef.current - y;
      const amount = dy * (dy > 0 ? 0.0028 : 0.004);
      if (handleDelta(dy, amount)) e.preventDefault();
      touchYRef.current = y;
    };

    const onTouchEnd = () => {
      touchYRef.current = null;
    };

    const onScroll = () => {
      const rect = rectOf();
      if (!rect) return;
      if (engagedRef.current) {
        if (Math.abs(window.scrollY - snapYRef.current) > 2) {
          window.scrollTo(0, snapYRef.current);
        }
        return;
      }
      if (rect.bottom <= 0 && targetRef.current < 1) targetRef.current = 1;
      if (rect.top >= dimsRef.current.vh && targetRef.current > 0) targetRef.current = 0;
    };

    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const switchMode = (next: MediaMode) => {
    if (next === mode) return;
    setMode(next);
    targetRef.current = 0;
    shownRef.current = 0;
    lastDrawnRef.current = -1;
    engagedRef.current = false;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (rect) window.scrollTo(0, window.scrollY + rect.top);
  };

  const cfg = MODES[mode];

  const titleStyle: React.CSSProperties = {
    fontSize: "clamp(2.5rem, 6vw, 6rem)",
    lineHeight: 0.9,
    letterSpacing: "-0.06em",
    willChange: "transform",
    textShadow: "0 6px 40px rgba(0,0,0,0.55)",
  };

  return (
    <div className="w-full overflow-x-clip bg-[#0a0a0a]">
      <section
        ref={sectionRef}
        className="relative w-full h-[100dvh] overflow-hidden bg-[#0a0a0a]"
        style={{ contain: "layout style paint" }}
      >
        {/* Video / Image switch */}
        <div className="absolute top-20 sm:top-24 right-4 z-[60] flex items-center p-[6px] rounded-[12px] border border-white/15 bg-black/50 backdrop-blur-md shadow-2xl">
          {(["video", "image"] as MediaMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => switchMode(m)}
              className={`px-5 py-2.5 rounded-[8px] text-[14px] font-medium transition-all duration-300 cursor-pointer ${
                mode === m
                  ? "bg-[#ff6b35] text-white shadow-[0_4px_20px_rgba(255,107,53,0.45)]"
                  : "bg-transparent text-white/70 hover:text-white"
              }`}
            >
              {MODES[m].label}
            </button>
          ))}
        </div>

        {/* Background */}
        <div
          ref={bgRef}
          className="absolute inset-0 z-0"
          style={{ willChange: "opacity, transform" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={cfg.bg}
            src={cfg.bg}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-transparent to-[#0a0a0a]/70" />
        </div>

        <div className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,107,53,0.28)_0%,rgba(10,10,10,0)_65%)]" />

        {/* Lightweight GPU-scaled glow behind the frame */}
        <div
          ref={glowRef}
          className="absolute top-1/2 left-1/2 z-[5] pointer-events-none rounded-[16px]"
          style={{
            width: 300,
            height: 400,
            transform: "translate3d(-50%, -50%, 0)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 50px rgba(255,107,53,0.2)",
            willChange: "transform",
          }}
        />

        {/* Expanding media frame (GPU clip-path — zero layout reflow) */}
        <div
          ref={frameRef}
          className="absolute top-1/2 left-1/2 z-10 overflow-hidden bg-[#0a0a0a]"
          style={{
            width: 1368,
            height: 765,
            transform: "translate3d(-50%, -50%, 0)",
            clipPath: "inset(182px 534px round 16px)",
            willChange: "clip-path",
          }}
        >
          {mode === "video" ? (
            <video
              key={cfg.media}
              src={cfg.media}
              poster={cfg.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              controls={false}
              disablePictureInPicture
              disableRemotePlayback
              className="w-full h-full object-cover pointer-events-none block"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={cfg.media}
              src={cfg.media}
              alt="Amazon account setup"
              className="w-full h-full object-cover object-center pointer-events-none block"
            />
          )}
          <div
            ref={overlayRef}
            className="absolute inset-0 bg-black pointer-events-none"
            style={{ opacity: cfg.overlayStart }}
          />
        </div>

        {/* Split title over the media */}
        <div className="absolute inset-0 z-20 w-full flex flex-col items-center justify-center gap-2 px-4 pointer-events-none">
          <h2
            ref={line1Ref}
            className="font-bold text-center text-white select-none whitespace-nowrap"
            style={titleStyle}
          >
            {cfg.lines[0]}
          </h2>
          <h2
            ref={line2Ref}
            className="font-bold text-center select-none whitespace-nowrap"
            style={{ ...titleStyle, color: ORANGE }}
          >
            {cfg.lines[1]}
          </h2>
        </div>

        {/* Scroll indicator */}
        <div
          ref={indicatorRef}
          className="absolute top-0 left-1/2 z-30 pointer-events-none flex flex-col items-center justify-center gap-3 text-white transition-opacity duration-300"
          style={{ transform: "translate3d(-50%, 684px, 0)", willChange: "transform, opacity" }}
        >
          <span
            className="uppercase text-center text-white"
            style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.32em" }}
          >
            SCROLL
          </span>
          <div
            className="flex justify-center rounded-full"
            style={{
              width: 28,
              height: 44,
              border: "1px solid rgba(255,255,255,0.5)",
              padding: 6,
            }}
          >
            <motion.div
              className="rounded-full"
              style={{ width: 6, height: 6, background: ORANGE }}
              animate={{ y: [0, 20, 0], opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
      </section>

      {/* Info section (dark + orange theme) */}
      <motion.section
        className="relative w-full bg-[#0a0a0a] text-white px-8 md:px-16 py-12 lg:py-24 overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#ff6b35]/15 blur-[140px] rounded-full pointer-events-none" />
        <div className="relative mx-auto max-w-[896px]">
          <p
            className="uppercase mb-4 text-[#ff6b35]"
            style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.3em" }}
          >
            Who We Are
          </p>

          <h2 className="text-[36px] md:text-[60px] font-semibold tracking-[-0.05em] text-white mb-8 max-w-[768px] leading-[1.08]">
            We help you build a strong{" "}
            <span className="text-[#ff6b35]">Amazon business.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <p className="text-[18px] leading-[32px] text-white/70">{cfg.intro}</p>
            <p className="text-[18px] leading-[32px] text-white/70">{cfg.intro2}</p>
          </div>

          <div className="w-full mt-20 h-px bg-gradient-to-r from-[#ff6b35]/60 via-white/10 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 py-16">
            {[
              { k: "Focus", v: "USA Amazon Wholesale" },
              { k: "Support", v: "Daily account help" },
              { k: "Clients", v: "300+ active sellers" },
            ].map((m) => (
              <div key={m.k}>
                <p
                  className="uppercase mb-3 text-white/40"
                  style={{ fontSize: 12, letterSpacing: "0.22em" }}
                >
                  {m.k}
                </p>
                <p className="text-[18px] font-medium text-white">{m.v}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
