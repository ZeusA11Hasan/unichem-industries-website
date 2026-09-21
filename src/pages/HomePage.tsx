import { useRef, useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { useLenis } from "../hooks/useLenis";
import { useScrollStory } from "../hooks/useScrollStory";
import WhyUnichem from "../components/WhyUnichem";
import ContactSection from "../components/ContactSection";
import AboutUnichem from "../components/AboutUnichem";
import CementBag3D from "../CementBag3D";
import CartButton from "../components/CartButton";
import WishlistButton from "../components/WishlistButton";
import CartDrawer from "../components/CartDrawer";
import WhatsAppFloatingButton from "../components/WhatsAppFloatingButton";
import ToastContainer from "../components/ui/Toast";
import { products as allProducts } from "../data/products";
import { bagSkins } from "../data/bagSkins";

const homeProducts = allProducts.slice(0, 7);

export default function HomePage() {
  // Initialize premium smooth scrolling (Lenis + GSAP ScrollTrigger sync).
  useLenis();

  const reduceMotion = useReducedMotion();
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bagSkinIndex, setBagSkinIndex] = useState(0);
  const [swapDirection, setSwapDirection] = useState(1);
  const [swapBusy, setSwapBusy] = useState(false);
  const swapBusyRef = useRef(false);
  const pauseAutoRef = useRef(false);

  // Section refs for scroll story
  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const productsRef = useRef<HTMLElement>(null);
  const thermaCardRef = useRef<HTMLLIElement>(null);
  const thermaSlotRef = useRef<HTMLDivElement>(null);

  const cycleBagSkin = useCallback(
    (dir: 1 | -1) => {
      if (swapBusyRef.current) return;
      setSwapDirection(dir);
      setBagSkinIndex((i) => (i + dir + bagSkins.length) % bagSkins.length);
    },
    [],
  );

  const activeBagSkin = bagSkins[bagSkinIndex] ?? bagSkins[0];
  /** Center tall card always matches the 3D bag currently in the scroll story */
  const bagLandingProductId = activeBagSkin.productId;

  const gridProducts = (() => {
    const landing =
      allProducts.find((p) => p.id === bagLandingProductId) ?? homeProducts[2];
    const others = homeProducts.filter((p) => p.id !== landing.id);
    // Keep landing in the middle slot (index 2) for the tall featured card layout
    return [...others.slice(0, 2), landing, ...others.slice(2)];
  })();

  useEffect(() => {
    swapBusyRef.current = swapBusy;
  }, [swapBusy]);

  // Auto-advance hero bag skins (forward: in from left, out to right)
  useEffect(() => {
    if (reduceMotion) return;
    const AUTO_MS = 8000;
    const id = window.setInterval(() => {
      if (swapBusyRef.current || pauseAutoRef.current) return;
      // Only while hero is still in view
      const hero = heroRef.current;
      if (hero) {
        const top = hero.getBoundingClientRect().top;
        if (top < -hero.offsetHeight * 0.55) return;
      }
      cycleBagSkin(1);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [cycleBagSkin, reduceMotion]);

  // scrollGroupRef connects the rendered THREE.Group to the R3F canvas.
  const scrollGroupRef = useRef<THREE.Group | null>(null);
  const floorFxRef = useRef<THREE.Group | null>(null);
  const [scrollGroup, setScrollGroup] = useState<THREE.Group | null>(null);
  const [camera, setCamera] = useState<THREE.Camera | null>(null);
  const [floorFx, setFloorFx] = useState<THREE.Group | null>(null);

  // Separate About bag ref (kept for the About section component)
  const aboutBagRef = useRef<THREE.Group | null>(null);
  const aboutStageRef = useRef<HTMLDivElement>(null);

  // Initialise GSAP scroll story once the bag + camera exist.
  useScrollStory({
    heroRef,
    aboutRef,
    stageRef: aboutStageRef,
    thermaCardRef,
    thermaSlotRef,
    scrollGroup,
    camera,
    floorFx,
  });

  useEffect(() => {
    const openCart = () => setCartOpen(true);
    window.addEventListener("open-cart", openCart);
    return () => window.removeEventListener("open-cart", openCart);
  }, []);

  return (
    <div className="max-w-[92rem] mx-auto px-1.5 md:px-0 bg-white min-h-screen overflow-x-hidden" style={{ backgroundColor: "#ffffff" }}>
      <ToastContainer />
      {/* ─────────────────────────────────────────────────────────
          FIXED 3D CANVAS OVERLAY — travels across Hero & About
          Canvas sits at z-index 50 with pointer-events:none so
          all HTML interactions beneath it remain fully clickable.
          Degraded / unmounted below md, reduced-motion, or weak devices.
          ───────────────────────────────────────────────────── */}
      <CementBag3D
        scrollGroupRef={scrollGroupRef}
        onGroupReady={setScrollGroup}
        onCameraReady={setCamera}
        floorFxRef={floorFxRef}
        onFloorFxReady={setFloorFx}
        skinIndex={bagSkinIndex}
        swapDirection={swapDirection}
        onSwapBusyChange={setSwapBusy}
      />

      {/* Hero Page Wrapper: under full viewport */}
      <div className="flex flex-col min-h-[calc(82dvh-1.75rem)] mb-[0.875rem] relative">

        {/* ----------------------------------------------------
            NAVBAR: Exactly matching the Mugsy layout
            ---------------------------------------------------- */}
        <nav className="flex flex-col w-full relative z-[100] mb-0">
          {/* Links and explore collection button */}
          <div className="flex items-center justify-between gap-3 sm:gap-4 flex-1 bg-[#183fad] text-white p-3.5 rounded-t-4xl">
            <div className="hidden md:block"></div>

            <ul className="hidden md:flex items-center gap-6 py-2.5">
              <li><a href="#hero" className="hover:text-[#F1BF0A] transition-colors">Home</a></li>
              <li><Link to="/products" className="hover:text-[#F1BF0A] transition-colors">Products</Link></li>
            </ul>

            {/* Mobile: yellow control — lines morph into X */}
            <motion.button
              type="button"
              className="md:hidden cursor-pointer rounded-full min-h-11 min-w-11 flex items-center justify-center bg-[#F1BF0A] text-[#090909] shadow-sm"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
              whileTap={reduceMotion ? undefined : { scale: 0.92 }}
              transition={{ type: "spring", stiffness: 500, damping: 28 }}
            >
              <span className="relative block h-3.5 w-5" aria-hidden="true">
                <motion.span
                  className="absolute left-0 top-0 block h-[2.5px] w-full origin-center rounded-full bg-current"
                  animate={
                    mobileMenuOpen
                      ? { top: "50%", y: "-50%", rotate: 45 }
                      : { top: 0, y: 0, rotate: 0 }
                  }
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 26 }}
                />
                <motion.span
                  className="absolute left-0 top-1/2 block h-[2.5px] w-full -translate-y-1/2 origin-center rounded-full bg-current"
                  animate={mobileMenuOpen ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.18 }}
                />
                <motion.span
                  className="absolute left-0 bottom-0 block h-[2.5px] w-full origin-center rounded-full bg-current"
                  animate={
                    mobileMenuOpen
                      ? { bottom: "50%", y: "50%", rotate: -45 }
                      : { bottom: 0, y: 0, rotate: 0 }
                  }
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 26 }}
                />
              </span>
            </motion.button>

            <a
              href="#contact"
              className="flex items-center gap-1.5 min-[480px]:gap-2 bg-[#F1BF0A] rounded-full py-1.5 pl-1.5 pr-3 min-[480px]:pr-4 text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1.5 after:rounded-full after:bg-white after:h-9 after:w-9 hover:after:w-full after:transition-[width] after:duration-1600 after:ease-[linear(0,0.029_0.8%,0.13_1.8%,0.908_7.2%,1.051_9.1%,1.112_11.2%,1.116_12.2%,1.106_13.4%,1.007_19.5%,0.987_23.1%,1.001_35%,1)] overflow-hidden hover:after:h-full hover:after:left-0 min-h-11"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="rounded-full p-1.5 relative z-10">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                </svg>
              </div>
              <span className="relative z-10 font-medium text-sm min-[480px]:text-base">Contact Us</span>
            </a>
          </div>

          {/* Mobile menu — slide + fade with staggered links */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                className="md:hidden absolute left-0 right-0 top-full z-[110] pt-1"
                role="dialog"
                aria-label="Mobile navigation"
                initial={reduceMotion ? false : { opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
                transition={
                  reduceMotion
                    ? { duration: 0.12 }
                    : { type: "spring", stiffness: 380, damping: 28, mass: 0.7 }
                }
              >
                <div className="rounded-b-3xl rounded-t-2xl bg-[#0f1f4d] text-white shadow-2xl ring-1 ring-white/15 overflow-hidden origin-top">
                  <motion.ul
                    className="flex flex-col py-2"
                    initial="closed"
                    animate="open"
                    exit="closed"
                    variants={{
                      open: {
                        transition: reduceMotion
                          ? { staggerChildren: 0 }
                          : { staggerChildren: 0.06, delayChildren: 0.04 },
                      },
                      closed: {
                        transition: reduceMotion
                          ? { staggerChildren: 0 }
                          : { staggerChildren: 0.03, staggerDirection: -1 },
                      },
                    }}
                  >
                    {(
                      [
                        { label: "Home", href: "#hero", type: "a" as const },
                        { label: "Products", href: "/products", type: "link" as const },
                        { label: "Contact", href: "#contact", type: "a" as const },
                      ] as const
                    ).map((item) => (
                      <motion.li
                        key={item.label}
                        variants={{
                          open: { opacity: 1, x: 0 },
                          closed: { opacity: 0, x: reduceMotion ? 0 : -14 },
                        }}
                        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 28 }}
                      >
                        {item.type === "link" ? (
                          <Link
                            to={item.href}
                            className="flex items-center min-h-12 px-5 py-3.5 text-base font-medium hover:bg-white/10 hover:text-[#F1BF0A] transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <a
                            href={item.href}
                            className="flex items-center min-h-12 px-5 py-3.5 text-base font-medium hover:bg-white/10 hover:text-[#F1BF0A] transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.label}
                          </a>
                        )}
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* ----------------------------------------------------
            SECTION 1: HERO - Exactly matching the Mugsy Header layout
            ---------------------------------------------------- */}
        <header id="hero" ref={heroRef} className="w-full bg-[#183fad] text-white px-3.5 pb-3.5 pt-2 sm:pt-3 rounded-b-4xl relative z-auto sm:z-0 overflow-visible -mt-[1px] flex-grow flex flex-col justify-start sm:justify-between">

          {/* Giant header title spells UNICHEM using vector paths */}
          <svg viewBox="0 0 46 11" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto max-w-[85rem] object-contain w-full mt-1 sm:mt-3 relative z-[50] sm:z-auto">
            {/* U */}
            <path d="M1 0V7C1 8.5 2 9.5 3.5 9.5C5 9.5 6 8.5 6 7V0H4.5V7C4.5 7.8 4 8.3 3.5 8.3C3 8.3 2.5 7.8 2.5 7V0H1Z" fill="white" />
            {/* N */}
            <path d="M8 9.5V0H9.5L12 6.5V0H13.5V9.5H12L9.5 3V9.5H8Z" fill="white" />
            {/* I */}
            <path d="M15.5 0H18V1.5H17.2V8H18V9.5H15.5V8H16.3V1.5H15.5V0Z" fill="white" />
            {/* C */}
            <path d="M22.5 9.5C20.5 9.5 19.5 8 19.5 4.75C19.5 1.5 20.5 0 22.5 0C24 0 24.8 1 24.8 2.2H23.3C23.3 1.6 23 1.3 22.5 1.3C21.6 1.3 21 2.2 21 4.75C21 7.3 21.6 8.2 22.5 8.2C23 8.2 23.3 7.9 23.3 7.3H24.8C24.8 8.5 24 9.5 22.5 9.5Z" fill="white" />
            {/* H */}
            <path d="M26.5 0H28V4H30.5V0H32V9.5H30.5V5.5H28V9.5H26.5V0Z" fill="white" />
            {/* E */}
            <path d="M34 0H38.5V1.5H35.5V4H38V5.5H35.5V8H38.5V9.5H34V0Z" fill="white" />
            {/* M */}
            <path d="M40.5 9.5V0H42L43 5.5L44 0H45.5V9.5H44.3V3.5L43.3 9.5H42.7L41.7 3.5V9.5H40.5Z" fill="white" />
          </svg>

          {/* Mobile-only dark-blue slot: bag lives here (above dark blue, behind light blue) */}
          <div className="relative h-56 sm:h-0 shrink-0" aria-hidden="true">
            <div
              data-bag-target="hero"
              className="pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2"
            />
          </div>

          {/*
            Mobile layer sandwich:
            dark blue (#183fad) < bag canvas (z-20) < this light blue card (z-30)
            so the bag sits above dark blue and tucks behind light blue (no button/text clash).
          */}
          <div className="mt-3 sm:mt-5 pt-4 bg-[#4565bc] rounded-4xl overflow-hidden relative z-[30] sm:z-auto isolate">
            <div className="flex flex-col sm:flex-row sm:items-stretch justify-between sm:bg-[#4565bc] rounded-b-4xl relative z-auto sm:z-10 px-3 sm:px-6 pb-6">
              {/* Mobile: 98% card hidden; copy stays on the light-blue layer above the bag */}
              <div className="flex flex-col justify-between mt-0 min-w-0 sm:max-w-xs">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeBagSkin.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                  >
                    <p className="text-[11px] uppercase tracking-[0.18em] text-white/70 mb-1">
                      {activeBagSkin.category}
                    </p>
                    <h2 className="text-[#F1BF0A] text-3xl sm:text-4xl font-anton tracking-wide leading-tight">
                      {activeBagSkin.shortName}
                    </h2>
                    <p className="mt-2 mb-3 sm:mb-0 text-sm sm:text-base leading-relaxed text-white/90 line-clamp-3">
                      {activeBagSkin.blurb}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-white">
                      ₹{activeBagSkin.price}
                      <span className="ml-2 text-white/50 line-through font-normal">
                        ₹{activeBagSkin.originalPrice}
                      </span>
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
              {/* Rating Box — desktop only; clashes with bag on mobile */}
              <div className="hidden sm:block bg-[#abb9de] rounded-2xl p-4 text-[#090909] sm:max-w-[185px]">
                <div className="flex items-center gap-4 sm:gap-0 sm:flex-col sm:items-start">
                  <span className="text-4xl font-bold">17+</span>
                  {/* Avatars */}
                  <div className="-space-x-3 my-4">
                    <img src="https://i.postimg.cc/y8g3KSxd/avatar-1.jpg" alt="" className="inline-block size-10 rounded-full outline -outline-offset-1 outline-black/5" />
                    <img src="https://i.postimg.cc/BnrLnQPp/avatar-2.jpg" alt="" className="inline-block size-10 rounded-full outline -outline-offset-1 outline-black/5" />
                    <img src="https://i.postimg.cc/W1BF1bqQ/avatar-3.jpg" alt="" className="inline-block size-10 rounded-full outline -outline-offset-1 outline-black/5" />
                  </div>
                </div>
                <p className="text-sm">Years of manufacturing excellence in construction chemicals.</p>
              </div>
            </div>

            {/* Bottom row navigation buttons inside header */}
            <div className="flex items-center sm:items-stretch justify-between gap-3 sm:gap-0 relative z-auto sm:z-[5] px-3 pb-3 pt-1 sm:p-0 after:content-[''] after:absolute after:-top-1/2 after:left-0 after:h-20 after:w-24 after:bg-[#183fad] after:-z-5 before:content-[''] before:absolute before:-top-1/2 before:right-0 before:h-20 before:w-24 before:bg-[#183fad] before:-z-5 after:hidden sm:after:block before:hidden sm:before:block">
              {/* Shop now button */}
              <div className="sm:bg-[#183fad] pb-0 pl-0 sm:pb-3 sm:pl-3 sm:p-6 rounded-none sm:rounded-tr-4xl sm:rounded-bl-4xl relative after:content-[''] after:absolute after:bottom-0 after:-right-1/2 after:h-1/2 after:w-full after:bg-[#183fad] after:-z-5 after:hidden sm:after:block">
                <Link to="/products" className="flex items-center gap-2 bg-[#F1BF0A] rounded-full py-1.5 pl-1.5 pr-4 text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1.5 after:rounded-full after:bg-white after:h-9 after:w-9 hover:after:w-full after:transition-[width] after:duration-1600 after:ease-[linear(0,0.029_0.8%,0.13_1.8%,0.908_7.2%,1.051_9.1%,1.112_11.2%,1.116_12.2%,1.106_13.4%,1.007_19.5%,0.987_23.1%,1.001_35%,1)] overflow-hidden hover:after:h-full hover:after:left-0 font-medium">
                  <div className="rounded-full p-1.5 relative z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                    </svg>
                  </div>
                  <span className="relative z-10">View Catalogue</span>
                </Link>
              </div>

              <div className="hidden sm:block bg-[#4565bc] flex-1 rounded-b-4xl relative z-10"></div>

              {/* Bag skin carousel arrows */}
              <div
                className="flex items-center gap-2 sm:gap-3 bg-transparent sm:bg-[#183fad] p-0 sm:p-6 rounded-none sm:rounded-tl-4xl sm:rounded-br-4xl relative after:content-[''] after:absolute after:bottom-0 after:-left-1/2 after:h-1/2 after:w-full after:bg-[#183fad] after:-z-5 after:hidden sm:after:block"
                onMouseEnter={() => { pauseAutoRef.current = true; }}
                onMouseLeave={() => { pauseAutoRef.current = false; }}
                onFocusCapture={() => { pauseAutoRef.current = true; }}
                onBlurCapture={() => { pauseAutoRef.current = false; }}
              >
                <div className="hidden sm:flex flex-col items-end mr-1 min-w-0 max-w-[10rem]">
                  <span className="text-[10px] uppercase tracking-wider text-white/60">Product</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeBagSkin.id}
                      initial={reduceMotion ? false : { opacity: 0, x: 6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, x: -6 }}
                      transition={{ duration: 0.22 }}
                      className="text-sm font-medium text-[#F1BF0A] truncate w-full text-right"
                      title={activeBagSkin.name}
                    >
                      {activeBagSkin.shortName}
                    </motion.span>
                  </AnimatePresence>
                  <span className="text-[11px] text-white/70 mt-0.5">
                    {bagSkinIndex + 1} / {bagSkins.length}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Previous bag skin"
                  disabled={swapBusy}
                  onClick={() => cycleBagSkin(-1)}
                  className="flex items-center bg-[#F1BF0A] rounded-full p-1.5 text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1.5 after:rounded-full after:bg-white after:h-9 after:w-9 after:transition-[width,left] after:duration-2000 after:ease-[linear(0,0.014_0.4%,0.054_0.8%,0.228_1.7%,1.141_4.6%,1.402_5.6%,1.565_6.6%,1.599_7%,1.617_7.5%,1.611_7.9%,1.58_8.4%,1.47_9.3%,0.924_12.1%,0.747_13.2%,0.655_14.1%,0.633_14.5%,0.62_15%,0.622_15.4%,0.639_15.9%,0.705_16.8%,1.052_19.7%,1.159_20.8%,1.214_21.7%,1.235_22.6%,1.221_23.5%,1.18_24.4%,0.972_27.2%,0.905_28.3%,0.869_29.2%,0.855_30.1%,0.862_31%,0.887_31.9%,1.06_35.9%,1.081_36.8%,1.089_37.7%,1.084_38.6%,1.069_39.5%,0.964_43.4%,0.945_45.2%,0.954_46.8%,1.019_50.7%,1.034_52.7%,1.029_54.3%,0.989_58.2%,0.979_60.3%,1.013_67.8%,0.992_75.3%,1.005_82.7%,0.997_90.4%,1)] overflow-hidden hover:after:size-full hover:after:left-0 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                >
                  <span className="rounded-full p-1.5 relative z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 15.75 3 12m0 0 3.75-3.75M3 12h18" />
                    </svg>
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Next bag skin"
                  disabled={swapBusy}
                  onClick={() => cycleBagSkin(1)}
                  className="flex items-center bg-[#F1BF0A] rounded-full p-1.5 text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1.5 after:rounded-full after:bg-white after:h-9 after:w-9 after:transition-[width,left] after:duration-2000 after:ease-[linear(0,0.014_0.4%,0.054_0.8%,0.228_1.7%,1.141_4.6%,1.402_5.6%,1.565_6.6%,1.599_7%,1.617_7.5%,1.611_7.9%,1.58_8.4%,1.47_9.3%,0.924_12.1%,0.747_13.2%,0.655_14.1%,0.633_14.5%,0.62_15%,0.622_15.4%,0.639_15.9%,0.705_16.8%,1.052_19.7%,1.159_20.8%,1.214_21.7%,1.235_22.6%,1.221_23.5%,1.18_24.4%,0.972_27.2%,0.905_28.3%,0.869_29.2%,0.855_30.1%,0.862_31%,0.887_31.9%,1.06_35.9%,1.081_36.8%,1.089_37.7%,1.084_38.6%,1.069_39.5%,0.964_43.4%,0.945_45.2%,0.954_46.8%,1.019_50.7%,1.034_52.7%,1.029_54.3%,0.989_58.2%,0.979_60.3%,1.013_67.8%,0.992_75.3%,1.005_82.7%,0.997_90.4%,1)] overflow-hidden hover:after:size-full hover:after:left-0 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                >
                  <span className="rounded-full p-1.5 relative z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* 3D Cement Bag Model — starts in hero and scrolls down */}
        </header>

      </div>

      {/* ----------------------------------------------------
      SECTION 2: ABOUT UNICHEM - Premium science-driven section
      ---------------------------------------------------- */}
      <AboutUnichem sectionRef={aboutRef} bagRef={aboutBagRef} stageRef={aboutStageRef} />

      {/* ----------------------------------------------------
          SECTION 9: MAIN EXPLORE GRID - Exactly styled like the original products grid
          ---------------------------------------------------- */}
      <main id="collection" ref={productsRef} className="mt-20 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-10">
          <h1 className="font-anton text-5xl/14 md:text-6xl/18 flex-1 text-[#090909]">EXPLORE THE <br className="hidden md:inline" />SKM RANGE</h1>
          <div className="flex-1 space-y-4 text-[#090909]/75">
            <p>From ready-mix plasters and tile adhesives to grouts and waterproofing systems—SKM delivers consistency and value in every bag we produce.</p>

            <Link to="/products" className="inline-flex items-center gap-2 bg-[#F1BF0A] rounded-full py-1.25 pl-1.25 pr-3.5 text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1.5 after:rounded-full after:bg-white after:h-9 after:w-9 hover:after:w-full after:transition-[width,color] after:duration-1600 after:ease-[linear(0,0.029_0.8%,0.13_1.8%,0.908_7.2%,1.051_9.1%,1.112_11.2%,1.116_12.2%,1.106_13.4%,1.007_19.5%,0.987_23.1%,1.001_35%,1)] overflow-hidden hover:after:h-full hover:after:left-0 border border-[#F1BF0A]">
              <div className="rounded-full p-1.5 relative z-10">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                </svg>
              </div>
              <span className="relative z-10 font-medium">View All Products</span>
            </Link>
          </div>
        </div>

        {/* Product Cards Grid: Exact Mugsy template */}
        <ul id="product-list" role="list" className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 md:grid-cols-3 md:auto-rows-fr mt-10">
          {gridProducts.map((product) => {
            const isBagLanding = product.id === bagLandingProductId;
            return (
            <li
              key={isBagLanding ? `landing-${product.id}` : product.id}
              ref={isBagLanding ? thermaCardRef : undefined}
              className={`col-span-1 flex flex-col rounded-3xl overflow-hidden bg-[#e9ecf6] product-card ${isBagLanding
                ? "md:col-start-2 md:row-start-1 md:row-span-2"
                : ""
                }`}
            >
              <div>
                {/* Header pricing block */}
                <div className="flex">
                  <div className="pl-3 flex-1 bg-[#e9ecf6] flex gap-2 items-center rounded-tr-2xl relative after:content-[''] after:absolute after:top-0 after:right-0 after:h-1/2 after:w-1/2 after:bg-white after:-z-5">
                    <span className="line-through text-[#b7bac5]">₹{product.originalPrice}</span>
                    <span className="font-semibold text-[#090909]">₹{product.price}</span>
                  </div>

                  {/* Action buttons wired to cart & wishlist contexts */}
                  <div className="flex items-center gap-1 bg-white pl-1.5 pr-px pt-1 pb-1.5 rounded-bl-3xl rounded-tr-3xl relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-1/2 after:w-1/2 after:bg-[#e9ecf6] after:-z-5">
                    <CartButton productId={product.id} onCartOpen={() => setCartOpen(true)} />
                    <WishlistButton productId={product.id} />
                  </div>
                </div>

                {/* Title */}
                <h3 className="pl-3 text-sm py-2 truncate bg-[#e9ecf6] rounded-tr-3xl text-[#090909] font-semibold">{product.name}</h3>
              </div>

              {/* Product image — landing slot shows only the 3D bag (no 2D packshot clash) */}
              <div className={`flex flex-1 flex-col px-2 pb-2 bg-[#e9ecf6] ${isBagLanding ? "gap-2" : ""}`}>
                {isBagLanding ? (
                  <div className="relative w-full flex-1 min-h-[18rem] sm:min-h-[24rem] md:min-h-[32rem] rounded-2xl overflow-hidden bg-[#dfe4f1]">
                    {/* Mobile only: show product image (3D bag landing is desktop) */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="select-none pointer-events-none absolute inset-0 h-full w-full object-contain object-center md:hidden"
                    />
                    {/* Desktop: soft stage for the live 3D bag */}
                    <div
                      className="absolute inset-0 hidden md:block"
                      style={{
                        background:
                          "radial-gradient(ellipse at center, #eef1f8 0%, #d5dced 55%, #c8d0e4 100%)",
                      }}
                    />
                    <div
                      ref={thermaSlotRef}
                      aria-hidden="true"
                      data-bag-target="therma"
                      className="pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2"
                    />
                    <div
                      aria-hidden="true"
                      data-bag-size="therma"
                      className="pointer-events-none absolute left-[16%] top-[14%] h-[72%] w-[68%]"
                    />
                  </div>
                ) : (
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="select-none pointer-events-none w-full shrink-0 rounded-2xl object-contain bg-[#dfe4f1] h-64 sm:h-80"
                  />
                )}
                <p className="text-xs text-[#090909]/60 px-1 pt-2 leading-tight line-clamp-3">{product.desc}</p>
              </div>
            </li>
            );
          })}

          <li
            aria-hidden="true"
            className="hidden md:block md:col-start-3 md:row-start-1 md:h-[24rem] rounded-3xl overflow-hidden bg-[#e9ecf6]"
          />

        </ul>
      </main>

      {/* WHY UNICHEM SECTION */}
      {/* Pass the same bagRef used for the About section to ensure the 3D model works */}
      <WhyUnichem />

      <ContactSection />

      {/* ----------------------------------------------------
          FOOTER: Exactly matching the Mugsy Footer layout
          ---------------------------------------------------- */}
      <footer className="max-w-[92rem] mx-auto bg-[#183fad] text-white px-4 sm:px-9.5 pb-4 mt-0 pt-6 sm:pt-10 rounded-t-4xl relative z-0 overflow-hidden">

        {/* Navigation list in footer */}
        <nav className="-mb-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm/6">
          <a href="#hero" className="hover:text-[#F1BF0A] transition-colors">Home</a>
          <Link to="/products" className="hover:text-[#F1BF0A] transition-colors">Products</Link>
          <a href="#contact" className="hover:text-[#F1BF0A] transition-colors">Contact</a>
        </nav>

        {/* Social SVGs and copyright */}
        <div className="mt-10 border-t border-white/30 pt-4 md:flex md:items-center md:justify-between">
          <div className="flex gap-x-6 justify-center md:justify-start md:order-2">
            <a href="#" className="text-white hover:text-[#F1BF0A] transition-colors">
              <span className="sr-only">Facebook</span>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-6">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" fillRule="evenodd"></path>
              </svg>
            </a>
            <a href="#" className="text-white hover:text-[#F1BF0A] transition-colors">
              <span className="sr-only">Instagram</span>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-6">
                <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.049 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" fillRule="evenodd"></path>
              </svg>
            </a>
            <a href="#" className="text-white hover:text-[#F1BF0A] transition-colors">
              <span className="sr-only">X</span>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-6">
                <path d="M13.6823 10.6218L20.2391 3H18.6854L12.9921 9.61788L8.44486 3H3.2002L10.0765 13.0074L3.2002 21H4.75404L10.7663 14.0113L15.5685 21H20.8131L13.6819 10.6218H13.6823ZM11.5541 13.0956L10.8574 12.0991L5.31391 4.16971H7.70053L12.1742 10.5689L12.8709 11.5655L18.6861 19.8835H16.2995L11.5541 13.096V13.0956Z"></path>
              </svg>
            </a>
            <a href="#" className="text-white hover:text-[#F1BF0A] transition-colors">
              <span className="sr-only">GitHub</span>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-6">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" fillRule="evenodd"></path>
              </svg>
            </a>
          </div>
          <p className="mt-4 sm:mt-8 text-sm/6 text-white/50 text-center md:text-left md:order-1 md:mt-0">© 2026 Unichem Industries Pvt. Ltd. · SKM — Strong Bonds, Stronger Trust.</p>
        </div>
      </footer>
      {/* WhatsApp DM — Chatbot.tsx retained for future use */}
      <WhatsAppFloatingButton />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
