import { useRef } from "react";
import * as THREE from "three";
import { useLenis } from "./hooks/useLenis";
import { useScrollStory } from "./hooks/useScrollStory";
import WhyUnichem from "./components/WhyUnichem";
import Chatbot from "./components/Chatbot";
import AboutUnichem from "./components/AboutUnichem";
import CementBag3D from "./CementBag3D";
import heroImage from "./assets/hero.png";

interface Product {
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  desc: string;
}

const products: Product[] = [
  {
    name: "HydroShield Marine",
    price: 150,
    originalPrice: 200,
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80",
    desc: "Covalent waterproof sealant for coastal foundations and ports."
  },
  {
    name: "Silica Grade-S",
    price: 70,
    originalPrice: 200,
    image: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=600&q=80",
    desc: "Precisely graded micro-silica packings for pore void elimination."
  },
  {
    name: "ThermaScreed Additive",
    price: 60,
    originalPrice: 200,
    image: heroImage,
    desc: "Lightweight thermal insulation polymer blend for architectural screeds."
  },
  {
    name: "Flow-Leveler 110",
    price: 110,
    originalPrice: 200,
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80",
    desc: "Superplasticizer for fluid self-consolidating concrete floor pours."
  },
  {
    name: "Lithium Densifier D-9",
    price: 140,
    originalPrice: 200,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80",
    desc: "Liquid silicate surface hardener for dust-proofing warehouse flooring."
  },
  {
    name: "CorroBlock Active",
    price: 180,
    originalPrice: 200,
    image: "https://images.unsplash.com/photo-1532187643603-ba119ca4109e?auto=format&fit=crop&w=600&q=80",
    desc: "Anodic corrosion inhibitor protecting interior structural steel reinforcements."
  },
  {
    name: "Ettringite Catalyst E-5",
    price: 50,
    originalPrice: 200,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
    desc: "Early-hydration accelerator for rapid setting and bridge structural repair."
  }
];

export default function App() {
  // Initialize premium smooth scrolling (Lenis + GSAP ScrollTrigger sync).
  useLenis();

  // Section refs for scroll story
  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const productsRef = useRef<HTMLElement>(null);
  const whyRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  // scrollGroupRef: the THREE.Group GSAP targets for all 3D transforms
  const heroScrollGroupRef = useRef<THREE.Group | null>(null);
  // Separate About bag ref (kept for future use inside About canvas)
  const aboutBagRef = useRef<THREE.Group | null>(null);
  void aboutBagRef; // suppress unused-var warning
  // landedRef: true once the bag has settled on the About podium
  const landedRef = useRef<boolean>(false);
  // Ref to the stage image inside About – target for Hero → About transition
  const aboutStageRef = useRef<HTMLImageElement>(null);
  // Ref to the first product card – target for About → Products transition
  const productTargetRef = useRef<HTMLLIElement>(null);

  // Initialise GSAP scroll story – all scroll-driven transforms target the .scroll-group
  useScrollStory({
    heroRef,
    aboutRef,
    productsRef,
    whyRef,
    footerRef,
    scrollGroupRef: heroScrollGroupRef,
    landedRef,
    aboutStageRef,
    productTargetRef,
  });

  return (
    <div className="max-w-[92rem] mx-auto px-1.5 md:px-0 bg-white min-h-screen" style={{ backgroundColor: "#ffffff" }}>

      {/* ─────────────────────────────────────────────────────────
          FIXED 3D CANVAS OVERLAY — travels across Hero & About
          Canvas sits at z-index 50 with pointer-events:none so
          all HTML interactions beneath it remain fully clickable.
          ───────────────────────────────────────────────────── */}
      <CementBag3D scrollGroupRef={heroScrollGroupRef} landedRef={landedRef} />

      {/* Hero Page Wrapper: full viewport height minus body padding */}
      <div className="flex flex-col min-h-[calc(100dvh-1.75rem)] mb-[0.875rem] relative">

        {/* ----------------------------------------------------
            NAVBAR: Exactly matching the Mugsy layout
            ---------------------------------------------------- */}
        <nav className="flex items-center w-full relative z-50 mb-0">
          {/* Links and explore collection button */}
          <div className="flex items-center justify-end min-[480px]:justify-between gap-4 flex-1 bg-[#183fad] text-white p-3.5 rounded-t-4xl">
            <div className="hidden md:block"></div>

            <ul className="hidden md:flex items-center gap-6 py-2.5">
              <li><a href="#hero" className="hover:text-[#F1BF0A] transition-colors">Home</a></li>
              <li><a href="#collection" className="hover:text-[#F1BF0A] transition-colors">Products</a></li>
            </ul>

            <button type="button" className="md:hidden cursor-pointer rounded" aria-label="Toggle Menu">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-9">
                <path fillRule="evenodd" d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
              </svg>
            </button>

            <a href="#collection" className="hidden min-[480px]:flex items-center gap-2 bg-[#F1BF0A] rounded-full py-1.5 pl-1.5 pr-4 text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1.5 after:rounded-full after:bg-white after:h-9 after:w-9 hover:after:w-full after:transition-[width] after:duration-1600 after:ease-[linear(0,0.029_0.8%,0.13_1.8%,0.908_7.2%,1.051_9.1%,1.112_11.2%,1.116_12.2%,1.106_13.4%,1.007_19.5%,0.987_23.1%,1.001_35%,1)] overflow-hidden hover:after:h-full hover:after:left-0">
              <div className="rounded-full p-1.5 relative z-10">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                </svg>
              </div>
              <span className="relative z-10 font-medium">Contact Us</span>
            </a>
          </div>
        </nav>

        {/* ----------------------------------------------------
            SECTION 1: HERO - Exactly matching the Mugsy Header layout
            ---------------------------------------------------- */}
        <header id="hero" ref={heroRef} className="w-full bg-[#183fad] text-white px-3.5 pb-3.5 pt-4 sm:pt-6 rounded-b-4xl relative z-0 overflow-visible -mt-[1px] flex-grow flex flex-col justify-between">

          {/* Giant header title spells UNICHEM using vector paths */}
          <svg viewBox="0 0 46 11" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto max-w-[85rem] object-contain w-full mt-6 sm:mt-10">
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

          {/* Two-column middle panel inside header */}
          <div className="mt-3 sm:mt-5 pt-4 bg-[#4565bc] rounded-4xl overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-stretch justify-between sm:bg-[#4565bc] rounded-b-4xl relative z-10 px-3 sm:px-6 pb-6">
              <div className="flex flex-col justify-between">
                <h2 className="text-[#F1BF0A] text-5xl font-anton tracking-wide">CHEMISTRY</h2>
                <p className="mt-2 mb-6 sm:mb-0 sm:mt-0 sm:max-w-xs z-20">
                  Engineering structural concrete performance from the molecular level up. Active dry co-polymers seal voids permanently.
                </p>
              </div>
              {/* Rating Box */}
              <div className="bg-[#abb9de] rounded-2xl p-4 text-[#090909] sm:max-w-[185px]">
                <div className="flex items-center gap-4 sm:gap-0 sm:flex-col sm:items-start">
                  <span className="text-4xl font-bold">98%</span>
                  {/* Avatars */}
                  <div className="-space-x-3 my-4">
                    <img src="https://i.postimg.cc/y8g3KSxd/avatar-1.jpg" alt="" className="inline-block size-10 rounded-full outline -outline-offset-1 outline-black/5" />
                    <img src="https://i.postimg.cc/BnrLnQPp/avatar-2.jpg" alt="" className="inline-block size-10 rounded-full outline -outline-offset-1 outline-black/5" />
                    <img src="https://i.postimg.cc/W1BF1bqQ/avatar-3.jpg" alt="" className="inline-block size-10 rounded-full outline -outline-offset-1 outline-black/5" />
                  </div>
                </div>
                <p className="text-sm">Client satisfaction index across high-load civil infrastructures.</p>
              </div>
            </div>

            {/* Bottom row navigation buttons inside header */}
            <div className="flex items-stretch justify-between relative z-5 after:content-[''] after:absolute after:-top-1/2 after:left-0 after:h-20 after:w-24 after:bg-[#183fad] after:-z-5 before:content-[''] before:absolute before:-top-1/2 before:right-0 before:h-20 before:w-24 before:bg-[#183fad] before:-z-5 after:hidden sm:after:block before:hidden sm:before:block">
              {/* Shop now button */}
              <div className="sm:bg-[#183fad] pb-3 pl-3 sm:p-6 rounded-tr-4xl rounded-bl-4xl relative after:content-[''] after:absolute after:bottom-0 after:-right-1/2 after:h-1/2 after:w-full after:bg-[#183fad] after:-z-5 after:hidden sm:after:block">
                <a href="#collection" className="flex items-center gap-2 bg-[#F1BF0A] rounded-full py-1.5 pl-1.5 pr-4 text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1.5 after:rounded-full after:bg-white after:h-9 after:w-9 hover:after:w-full after:transition-[width] after:duration-1600 after:ease-[linear(0,0.029_0.8%,0.13_1.8%,0.908_7.2%,1.051_9.1%,1.112_11.2%,1.116_12.2%,1.106_13.4%,1.007_19.5%,0.987_23.1%,1.001_35%,1)] overflow-hidden hover:after:h-full hover:after:left-0 font-medium">
                  <div className="rounded-full p-1.5 relative z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                    </svg>
                  </div>
                  <span className="relative z-10">Shop Now</span>
                </a>
              </div>

              <div className="hidden sm:block bg-[#4565bc] flex-1 rounded-b-4xl relative z-10"></div>

              {/* Nav Arrows */}
              <div className="hidden sm:flex items-center gap-3 bg-[#183fad] p-6 rounded-tl-4xl rounded-br-4xl relative after:content-[''] after:absolute after:bottom-0 after:-left-1/2 after:h-1/2 after:w-full after:bg-[#183fad] after:-z-5">
                <button type="button" className="flex items-center bg-[#F1BF0A] rounded-full p-1.5 text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1.5 after:rounded-full after:bg-white after:h-9 after:w-9 after:transition-[width,left] after:duration-2000 after:ease-[linear(0,0.014_0.4%,0.054_0.8%,0.228_1.7%,1.141_4.6%,1.402_5.6%,1.565_6.6%,1.599_7%,1.617_7.5%,1.611_7.9%,1.58_8.4%,1.47_9.3%,0.924_12.1%,0.747_13.2%,0.655_14.1%,0.633_14.5%,0.62_15%,0.622_15.4%,0.639_15.9%,0.705_16.8%,1.052_19.7%,1.159_20.8%,1.214_21.7%,1.235_22.6%,1.221_23.5%,1.18_24.4%,0.972_27.2%,0.905_28.3%,0.869_29.2%,0.855_30.1%,0.862_31%,0.887_31.9%,1.06_35.9%,1.081_36.8%,1.089_37.7%,1.084_38.6%,1.069_39.5%,0.964_43.4%,0.945_45.2%,0.954_46.8%,1.019_50.7%,1.034_52.7%,1.029_54.3%,0.989_58.2%,0.979_60.3%,1.013_67.8%,0.992_75.3%,1.005_82.7%,0.997_90.4%,1)] overflow-hidden hover:after:size-full hover:after:left-0 cursor-pointer">
                  <span className="rounded-full p-1.5 relative z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 15.75 3 12m0 0 3.75-3.75M3 12h18" />
                    </svg>
                  </span>
                </button>
                <button type="button" className="flex items-center bg-[#F1BF0A] rounded-full p-1.5 text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1.5 after:rounded-full after:bg-white after:h-9 after:w-9 after:transition-[width,left] after:duration-2000 after:ease-[linear(0,0.014_0.4%,0.054_0.8%,0.228_1.7%,1.141_4.6%,1.402_5.6%,1.565_6.6%,1.599_7%,1.617_7.5%,1.611_7.9%,1.58_8.4%,1.47_9.3%,0.924_12.1%,0.747_13.2%,0.655_14.1%,0.633_14.5%,0.62_15%,0.622_15.4%,0.639_15.9%,0.705_16.8%,1.052_19.7%,1.159_20.8%,1.214_21.7%,1.235_22.6%,1.221_23.5%,1.18_24.4%,0.972_27.2%,0.905_28.3%,0.869_29.2%,0.855_30.1%,0.862_31%,0.887_31.9%,1.06_35.9%,1.081_36.8%,1.089_37.7%,1.084_38.6%,1.069_39.5%,0.964_43.4%,0.945_45.2%,0.954_46.8%,1.019_50.7%,1.034_52.7%,1.029_54.3%,0.989_58.2%,0.979_60.3%,1.013_67.8%,0.992_75.3%,1.005_82.7%,0.997_90.4%,1)] overflow-hidden hover:after:size-full hover:after:left-0 cursor-pointer">
                  <span className="rounded-full p-1.5 relative z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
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
          <h1 className="font-anton text-5xl/14 md:text-6xl/18 flex-1 text-[#090909]">EXPLORE THE <br className="hidden md:inline" />COLLECTION</h1>
          <div className="flex-1 space-y-4 text-[#090909]/75">
            <p>Advanced chemical admixtures and dry-mix co-polymers. Engineered to withstand sulfate and water weather matrices.</p>

            <a href="#collection" className="inline-flex items-center gap-2 bg-[#F1BF0A] rounded-full py-1.25 pl-1.25 pr-3.5 text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1.5 after:rounded-full after:bg-white after:h-9 after:w-9 hover:after:w-full after:transition-[width,color] after:duration-1600 after:ease-[linear(0,0.029_0.8%,0.13_1.8%,0.908_7.2%,1.051_9.1%,1.112_11.2%,1.116_12.2%,1.106_13.4%,1.007_19.5%,0.987_23.1%,1.001_35%,1)] overflow-hidden hover:after:h-full hover:after:left-0 border border-[#F1BF0A]">
              <div className="rounded-full p-1.5 relative z-10">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                </svg>
              </div>
              <span className="relative z-10 font-medium">Transact Quote</span>
            </a>
          </div>
        </div>

        {/* Product Cards Grid: Exact Mugsy template */}
        <ul id="product-list" role="list" className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 md:grid-cols-3 md:auto-rows-fr mt-10">
          {products.map((product) => (
            <li
              key={product.name}
              className={`col-span-1 flex flex-col rounded-3xl overflow-hidden bg-[#e9ecf6] product-card ${product.name === "ThermaScreed Additive"
                ? "md:col-start-2 md:row-start-1 md:row-span-2"
                : ""
                }`}
            >
              <div>
                {/* Header pricing block */}
                <div className="flex">
                  <div className="pl-3 flex-1 bg-[#e9ecf6] flex gap-2 items-center rounded-tr-2xl relative after:content-[''] after:absolute after:top-0 after:right-0 after:h-1/2 after:w-1/2 after:bg-white after:-z-5">
                    <span className="line-through text-[#b7bac5]">${product.originalPrice}</span>
                    <span className="font-semibold text-[#090909]">${product.price} / kg</span>
                  </div>

                  {/* Action buttons with the exact elastic physics transition */}
                  <div className="flex items-center gap-1 bg-white pl-1.5 pr-px pt-1 pb-1.5 rounded-bl-3xl rounded-tr-3xl relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-1/2 after:w-1/2 after:bg-[#e9ecf6] after:-z-5">

                    <button type="button" className="flex items-center bg-[#F1BF0A] rounded-full p-1.25 text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1.25 after:rounded-full after:bg-white after:w-8 after:h-8 sm:after:h-5.5 sm:after:w-5.5 after:transition-[width,left] after:duration-2000 after:ease-[linear(0,0.014_0.4%,0.054_0.8%,0.228_1.7%,1.141_4.6%,1.402_5.6%,1.565_6.6%,1.599_7%,1.617_7.5%,1.611_7.9%,1.58_8.4%,1.47_9.3%,0.924_12.1%,0.747_13.2%,0.655_14.1%,0.633_14.5%,0.62_15%,0.622_15.4%,0.639_15.9%,0.705_16.8%,1.052_19.7%,1.159_20.8%,1.214_21.7%,1.235_22.6%,1.221_23.5%,1.18_24.4%,0.972_27.2%,0.905_28.3%,0.869_29.2%,0.855_30.1%,0.862_31%,0.887_31.9%,1.06_35.9%,1.081_36.8%,1.089_37.7%,1.084_38.6%,1.069_39.5%,0.964_43.4%,0.945_45.2%,0.954_46.8%,1.019_50.7%,1.034_52.7%,1.029_54.3%,0.989_58.2%,0.979_60.3%,1.013_67.8%,0.992_75.3%,1.005_82.7%,0.997_90.4%,1)] overflow-hidden hover:after:size-full hover:after:left-0 cursor-pointer border border-[#F1BF0A]">
                      <span className="rounded-full p-1.5 sm:p-1 relative z-10">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5 sm:size-3.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                        </svg>
                      </span>
                    </button>

                    <button type="button" className="flex items-center bg-[#F1BF0A] rounded-full p-1.25 text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1.25 after:rounded-full after:bg-white after:w-8 after:h-8 sm:after:h-5.5 sm:after:w-5.5 after:transition-[width,left] after:duration-2000 after:ease-[linear(0,0.014_0.4%,0.054_0.8%,0.228_1.7%,1.141_4.6%,1.402_5.6%,1.565_6.6%,1.599_7%,1.617_7.5%,1.611_7.9%,1.58_8.4%,1.47_9.3%,0.924_12.1%,0.747_13.2%,0.655_14.1%,0.633_14.5%,0.62_15%,0.622_15.4%,0.639_15.9%,0.705_16.8%,1.052_19.7%,1.159_20.8%,1.214_21.7%,1.235_22.6%,1.221_23.5%,1.18_24.4%,0.972_27.2%,0.905_28.3%,0.869_29.2%,0.855_30.1%,0.862_31%,0.887_31.9%,1.06_35.9%,1.081_36.8%,1.089_37.7%,1.084_38.6%,1.069_39.5%,0.964_43.4%,0.945_45.2%,0.954_46.8%,1.019_50.7%,1.034_52.7%,1.029_54.3%,0.989_58.2%,0.979_60.3%,1.013_67.8%,0.992_75.3%,1.005_82.7%,0.997_90.4%,1)] overflow-hidden hover:after:size-full hover:after:left-0 cursor-pointer border border-[#F1BF0A]">
                      <span className="rounded-full p-1.5 sm:p-1 relative z-10">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5 sm:size-3.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                      </span>
                    </button>

                  </div>
                </div>

                {/* Title */}
                <h3 className="pl-3 text-sm py-2 truncate bg-[#e9ecf6] rounded-tr-3xl text-[#090909] font-semibold">{product.name}</h3>
              </div>

              {/* Product image */}
              <div className={`flex flex-1 flex-col px-2 pb-2 bg-[#e9ecf6] ${product.name === "ThermaScreed Additive" ? "gap-2" : ""}`}>
                {product.name === "ThermaScreed Additive" ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="select-none pointer-events-none w-full flex-1 min-h-[32rem] rounded-2xl object-cover object-center bg-[#dfe4f1]"
                  />
                ) : (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="select-none pointer-events-none w-full shrink-0 rounded-2xl object-cover bg-[#dfe4f1] h-80"
                  />
                )}
                <p className="text-[11px] text-[#090909]/60 px-1 pt-2 leading-tight">{product.desc}</p>
              </div>
            </li>
          ))}

          <li
            aria-hidden="true"
            className="hidden md:block md:col-start-3 md:row-start-1 md:h-[24rem] rounded-3xl overflow-hidden bg-[#e9ecf6]"
          />

        </ul>
      </main>

      {/* WHY UNICHEM SECTION */}
      {/* Pass the same bagRef used for the About section to ensure the 3D model works */}
      <WhyUnichem />

      {/* ----------------------------------------------------
          FOOTER: Exactly matching the Mugsy Footer layout
          ---------------------------------------------------- */}
      <footer ref={footerRef} className="max-w-[92rem] mx-auto bg-[#183fad] text-white px-4 sm:px-9.5 pb-4 mt-20 pt-6 sm:pt-10 rounded-t-4xl relative z-0 overflow-hidden">

        {/* Navigation list in footer */}
        <nav className="-mb-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm/6">
          <a href="#hero" className="hover:text-[#F1BF0A] transition-colors">Home</a>
          <a href="#collection" className="hover:text-[#F1BF0A] transition-colors">Collection</a>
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
          <p className="mt-4 sm:mt-8 text-sm/6 text-white/50 text-center md:text-left md:order-1 md:mt-0">© 2026 UNICHEM Industries Inc. All rights reserved.</p>
        </div>
      </footer>
      {/* Chatbot floating button and UI */}
      <Chatbot />
    </div>
  );
}
