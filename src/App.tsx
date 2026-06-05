import React, { useEffect, useRef, useState, Suspense, lazy } from "react";

const CementBag3D = lazy(() => import("./CementBag3D"));
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Shield,
  Database,
  Award,
  Sparkles
} from "lucide-react";

// Register ScrollTrigger safely
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Product {
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  desc: string;
}

const products: Product[] = [
  {
    name: "Lattice Lock C-1",
    price: 120,
    originalPrice: 200,
    image: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=600&q=80",
    desc: "Crystalline dry-mix polymer admixture for self-healing concrete matrices."
  },
  {
    name: "Flex-Crete 80",
    price: 80,
    originalPrice: 200,
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=600&q=80",
    desc: "Highly elastic mortar additive to prevent cracking under high tensile stress."
  },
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
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=600&q=80",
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
  const containerRef = useRef<HTMLDivElement>(null);

  // Interactive Simulator States
  const [waterCement, setWaterCement] = useState<number>(0.38);
  const [aggregates] = useState<number>(65);
  const [additive, setAdditive] = useState<number>(2.5);
  const [simulationRunning] = useState<boolean>(true);

  // Drag comparison slider state
  const [sliderPos, setSliderPos] = useState<number>(50);
  const comparisonContainerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef<boolean>(false);

  // Molecular interactive state
  const [bondingMode, setBondingMode] = useState<"standard" | "unichem">("unichem");

  // Contact Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    industry: "infrastructure",
    message: ""
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Computed metrics for Mix Lab
  const calcMetrics = () => {
    const baseSlump = (waterCement - 0.25) * 500;
    const slumpBoost = (additive / 5.0) * 120;
    const finalSlump = Math.min(Math.max(baseSlump + slumpBoost, 10), 240);

    const waterFactor = 100 - (waterCement - 0.28) * 160;
    const additiveFactor = (additive / 5.0) * 35;
    const finalStrength = Math.min(Math.max(waterFactor + additiveFactor, 15), 115);

    const shrinkPotential = (waterCement - 0.25) * 120;
    const additiveFix = (additive / 5.0) * 90;
    const crackResistance = Math.min(Math.max(100 - shrinkPotential + additiveFix, 20), 99);

    const carbonSaving = Math.min(Math.max((additive * 4.5) + (0.45 - waterCement) * 20, 0), 30);

    return {
      slump: Math.round(finalSlump),
      strength: Math.round(finalStrength * 10) / 10,
      cracking: Math.round(crackResistance),
      carbon: Math.round(carbonSaving * 10) / 10
    };
  };

  const metrics = calcMetrics();

  // ----------------------------------------------------
  // Interactive Canvas: Section 2 Molecular Viewer
  // ----------------------------------------------------
  const molecularCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = molecularCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width = canvas.parentElement?.clientWidth || 600;
    let height = canvas.height = 360;

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = 360;
      }
    };
    window.addEventListener("resize", handleResize);

    class NodeParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      type: "calcium" | "silicate" | "polymer";
      originalX: number;
      originalY: number;

      constructor(x: number, y: number, type: "calcium" | "silicate" | "polymer") {
        this.x = x;
        this.y = y;
        this.originalX = x;
        this.originalY = y;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.radius = type === "polymer" ? 3.5 : type === "calcium" ? 6 : 8;
        this.type = type;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 10 || this.x > width - 10) this.vx *= -1;
        if (this.y < 10 || this.y > height - 10) this.vy *= -1;

        const dx = this.originalX - this.x;
        const dy = this.originalY - this.y;
        this.vx += dx * 0.0015;
        this.vy += dy * 0.0015;
      }

      draw(c: CanvasRenderingContext2D) {
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        if (this.type === "calcium") {
          c.fillStyle = "#183fad"; // Navy Blue
          c.strokeStyle = "rgba(241, 191, 10, 0.4)";
          c.lineWidth = 1;
          c.stroke();
        } else if (this.type === "silicate") {
          c.fillStyle = "#abb9de"; // Cement gray blue
        } else {
          c.fillStyle = "#F1BF0A"; // Yellow Polymer
        }
        c.fill();
      }
    }

    const particles: NodeParticle[] = [];

    for (let i = 0; i < 16; i++) {
      particles.push(new NodeParticle(
        50 + Math.random() * (width - 100),
        50 + Math.random() * (height - 100),
        i % 2 === 0 ? "calcium" : "silicate"
      ));
    }

    const polymerChains: NodeParticle[][] = [];
    const chainCount = 2;
    const nodesPerChain = 6;

    for (let c = 0; c < chainCount; c++) {
      const chain: NodeParticle[] = [];
      const startX = 60 + (c * (width / 2.5));
      for (let n = 0; n < nodesPerChain; n++) {
        const p = new NodeParticle(
          startX + (n * 40) + (Math.random() - 0.5) * 10,
          100 + (c * 90) + Math.sin(n * 0.9) * 30 + (Math.random() - 0.5) * 10,
          "polymer"
        );
        chain.push(p);
        particles.push(p);
      }
      polymerChains.push(chain);
    }

    let mouse = { x: -1000, y: -1000, active: false };
    let activeDragParticle: NodeParticle | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;

      if (activeDragParticle) {
        activeDragParticle.x = mouse.x;
        activeDragParticle.y = mouse.y;
        activeDragParticle.originalX = mouse.x;
        activeDragParticle.originalY = mouse.y;
      }
    };

    const handleMouseDown = () => {
      mouse.active = true;
      let closest: NodeParticle | null = null;
      let minDist = 30;
      particles.forEach(p => {
        const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (d < minDist) {
          minDist = d;
          closest = p;
        }
      });
      if (closest) activeDragParticle = closest;
    };

    const handleMouseUp = () => {
      mouse.active = false;
      activeDragParticle = null;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    const drawLoop = () => {
      ctx.clearRect(0, 0, width, height);

      // Light blueprint background grid
      ctx.strokeStyle = "rgba(24, 63, 173, 0.05)";
      ctx.lineWidth = 1;
      const gridSize = 25;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      particles.forEach(p => p.update());

      ctx.lineWidth = 1;

      if (bondingMode === "standard") {
        particles.forEach((p1, idx) => {
          if (p1.type === "polymer") return;
          particles.forEach((p2, idx2) => {
            if (idx2 <= idx || p2.type === "polymer") return;
            const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
            if (dist < 80) {
              ctx.strokeStyle = `rgba(24, 63, 173, ${0.35 * (1 - dist / 80)})`;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          });
        });
      } else {
        ctx.lineWidth = 2.5;
        polymerChains.forEach(chain => {
          for (let i = 0; i < chain.length - 1; i++) {
            ctx.strokeStyle = "rgba(241, 191, 10, 0.7)";
            ctx.beginPath();
            ctx.moveTo(chain[i].x, chain[i].y);
            ctx.lineTo(chain[i + 1].x, chain[i + 1].y);
            ctx.stroke();
          }
        });

        ctx.lineWidth = 1.2;
        particles.forEach(p => {
          if (p.type !== "polymer") {
            particles.forEach(poly => {
              if (poly.type === "polymer") {
                const dist = Math.hypot(p.x - poly.x, p.y - poly.y);
                if (dist < 85) {
                  ctx.strokeStyle = `rgba(24, 63, 173, ${0.45 * (1 - dist / 85)})`;
                  ctx.beginPath();
                  ctx.moveTo(p.x, p.y);
                  ctx.lineTo(poly.x, poly.y);
                  ctx.stroke();

                  const pull = 0.04 * (1 - dist / 85);
                  p.vx += (poly.x - p.x) * pull;
                  p.vy += (poly.y - p.y) * pull;
                }
              }
            });
          }
        });
      }

      particles.forEach(p => p.draw(ctx));

      if (mouse.x > 0 && mouse.x < width) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 20, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(241, 191, 10, 0.25)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(drawLoop);
    };

    drawLoop();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [bondingMode]);

  // ----------------------------------------------------
  // Interactive Canvas: Section 4 Hydration Simulator
  // ----------------------------------------------------
  const hydrationCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = hydrationCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    let width = canvas.width = 380;
    let height = canvas.height = 240;

    interface Crystal {
      x: number;
      y: number;
      angle: number;
      length: number;
      maxLength: number;
      speed: number;
      color: string;
    }

    let crystals: Crystal[] = [];
    let cementGrains = [
      { x: 90, y: 120, r: 20 },
      { x: 290, y: 120, r: 24 },
      { x: 190, y: 60, r: 16 },
      { x: 190, y: 180, r: 18 }
    ];

    const initSimulation = () => {
      crystals = [];
      cementGrains.forEach(grain => {
        const baseCount = 15;
        const waterModifier = (0.7 - waterCement) * 20;
        const additiveModifier = additive * 10;
        const totalCrystals = Math.round(baseCount + waterModifier + additiveModifier);

        for (let i = 0; i < totalCrystals; i++) {
          const angle = (i / totalCrystals) * Math.PI * 2 + (Math.random() - 0.5) * 0.15;
          const isHighAdditive = additive > 2.0;
          const maxLength = 20 + Math.random() * 45 + (isHighAdditive ? 15 : 0);

          crystals.push({
            x: grain.x + Math.cos(angle) * (grain.r - 2),
            y: grain.y + Math.sin(angle) * (grain.r - 2),
            angle: angle,
            length: 1,
            maxLength: maxLength,
            speed: 0.2 + Math.random() * 0.5 + (additive * 0.1),
            color: isHighAdditive
              ? `rgba(241, 191, 10, ${0.5 + Math.random() * 0.4})`
              : `rgba(24, 63, 173, ${0.3 + Math.random() * 0.3})`
          });
        }
      });
    };

    initSimulation();

    const loop = () => {
      ctx.fillStyle = "#e9ecf6";
      ctx.fillRect(0, 0, width, height);

      if (waterCement > 0.45) {
        ctx.fillStyle = "rgba(24, 63, 173, 0.05)";
        ctx.beginPath();
        ctx.arc(70, 70, (waterCement - 0.35) * 100, 0, Math.PI * 2);
        ctx.arc(310, 170, (waterCement - 0.35) * 80, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = "10px Inter";
        ctx.fillStyle = "rgba(24, 63, 173, 0.5)";
        ctx.fillText("Capillary Pores", 140, 125);
      }

      cementGrains.forEach(g => {
        ctx.strokeStyle = "#abb9de";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.stroke();
      });

      crystals.forEach(c => {
        if (c.length < c.maxLength) {
          c.length += c.speed;
        }

        const endX = c.x + Math.cos(c.angle) * c.length;
        const endY = c.y + Math.sin(c.angle) * c.length;

        ctx.strokeStyle = c.color;
        ctx.lineWidth = additive > 3.0 ? 1.6 : 1.0;
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      });

      ctx.fillStyle = "#090909";
      ctx.font = "11px Inter";
      ctx.fillText("CSH Crystallization Phase", 12, 20);

      animFrame = requestAnimationFrame(loop);
    };

    if (simulationRunning) {
      loop();
    }

    return () => {
      cancelAnimationFrame(animFrame);
    };
  }, [waterCement, aggregates, additive, simulationRunning]);

  // ----------------------------------------------------
  // Split Slider Drag Mechanics
  // ----------------------------------------------------
  const handleSliderMove = (clientX: number) => {
    const container = comparisonContainerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    handleSliderMove(e.touches[0].clientX);
  };

  const handleMouseMoveGlobal = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleSliderMove(e.clientX);
  };

  const handleMouseUpGlobal = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMoveGlobal);
    window.addEventListener("mouseup", handleMouseUpGlobal);
    window.addEventListener("touchmove", handleTouchMove);
    window.addEventListener("touchend", handleMouseUpGlobal);

    return () => {
      window.removeEventListener("mousemove", handleMouseMoveGlobal);
      window.removeEventListener("mouseup", handleMouseUpGlobal);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUpGlobal);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: "", email: "", company: "", industry: "infrastructure", message: "" });
    }, 4000);
  };

  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>(".reveal-on-scroll").forEach((section) => {
      gsap.from(section, {
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          toggleActions: "play none none none"
        },
        y: 40,
        opacity: 0,
        duration: 1.0,
        ease: "power2.out"
      });
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="max-w-[92rem] mx-auto px-1.5 md:px-0 bg-white min-h-screen" style={{ backgroundColor: '#ffffff' }}>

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
              <li><a href="#lab" className="hover:text-[#F1BF0A] transition-colors">Lab</a></li>
              <li><a href="#collection" className="hover:text-[#F1BF0A] transition-colors">Products</a></li>
              <li><a href="#contact" className="hover:text-[#F1BF0A] transition-colors">Inquiry</a></li>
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
              <span className="relative z-10 font-medium">Explore Science</span>
            </a>
          </div>
        </nav>

        {/* ----------------------------------------------------
            SECTION 1: HERO - Exactly matching the Mugsy Header layout
            ---------------------------------------------------- */}
        <header id="hero" className="w-full bg-[#183fad] text-white px-3.5 pb-3.5 pt-4 sm:pt-6 rounded-b-4xl relative z-0 overflow-visible -mt-[1px] flex-grow flex flex-col justify-between">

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
                <a href="#lab" className="flex items-center gap-2 bg-[#F1BF0A] rounded-full py-1.5 pl-1.5 pr-4 text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1.5 after:rounded-full after:bg-white after:h-9 after:w-9 hover:after:w-full after:transition-[width] after:duration-1600 after:ease-[linear(0,0.029_0.8%,0.13_1.8%,0.908_7.2%,1.051_9.1%,1.112_11.2%,1.116_12.2%,1.106_13.4%,1.007_19.5%,0.987_23.1%,1.001_35%,1)] overflow-hidden hover:after:h-full hover:after:left-0 font-medium">
                  <div className="rounded-full p-1.5 relative z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                    </svg>
                  </div>
                  <span className="relative z-10">Synthesize Now</span>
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

          {/* 3D Cement Bag Model — larger canvas to prevent clipping */}
          <div className="hidden md:block absolute bottom-0 left-[50%] -translate-x-1/2 z-40 select-none overflow-visible" style={{ width: '850px', height: '850px' }}>
            <Suspense fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-white/30 border-t-[#F1BF0A] rounded-full animate-spin" />
              </div>
            }>
              <CementBag3D />
            </Suspense>
          </div>

        </header>
      </div>

      {/* ----------------------------------------------------
          SECTION 2: THE INVISIBLE FOUNDATION (Molecular Simulation)
          ---------------------------------------------------- */}
      <section id="lab" className="reveal-on-scroll mt-20 bg-white border border-[#e9ecf6] rounded-4xl p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="bg-[#183fad] text-white text-xs font-mono px-3.5 py-1 rounded-full uppercase tracking-wider">
              Lattice Lock Mechanism
            </span>
            <h2 className="font-anton text-4xl text-[#090909] uppercase leading-none">
              The Invisible Foundation
            </h2>
            <p className="text-sm leading-relaxed text-[#090909]/75">
              Standard cement hydration leaves critical microscopical void spaces. These spaces initiate cracks under tension.
            </p>
            <p className="text-sm leading-relaxed text-[#090909]/75">
              UNICHEM active polymers form cross-linked chemical bonds with inorganic silicate tetrahedra, filling void space and locking aggregates.
            </p>

            <div className="pt-2">
              <span className="block text-xs font-mono text-[#090909]/50 mb-2 uppercase">Lattice Configuration:</span>
              <div className="inline-flex rounded-lg bg-[#e9ecf6] p-1">
                <button
                  onClick={() => setBondingMode("standard")}
                  className={`px-3 py-1.5 text-xs font-mono rounded-md transition-all ${bondingMode === "standard"
                      ? "bg-white text-[#090909] shadow-sm font-semibold"
                      : "text-[#090909]/60 hover:text-[#090909]"
                    }`}
                >
                  OPC Mortar
                </button>
                <button
                  onClick={() => setBondingMode("unichem")}
                  className={`px-3 py-1.5 text-xs font-mono rounded-md transition-all flex items-center gap-1 ${bondingMode === "unichem"
                      ? "bg-[#F1BF0A] text-[#090909] shadow-sm font-bold"
                      : "text-[#090909]/60 hover:text-[#090909]"
                    }`}
                >
                  <Sparkles className="size-3" />
                  Unichem Web
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#e9ecf6]/40 border border-[#e9ecf6] rounded-3xl p-4">
            <div className="bg-white rounded-2xl overflow-hidden border border-[#e9ecf6]">
              <canvas ref={molecularCanvasRef} className="w-full block" />
            </div>
            <div className="mt-3 flex justify-between text-xs font-mono text-[#090909]/60 px-1">
              <span>Attraction rigidity: <strong>{bondingMode === "unichem" ? "Deflective Resist" : "Low Shear Limit"}</strong></span>
              <span>Lattice voids: <strong>{bondingMode === "unichem" ? "0.02%" : "8.45%"}</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------
          SECTION 3 & 4: THE GRAIN & THE MIX (Simulator Lab)
          ---------------------------------------------------- */}
      <section className="reveal-on-scroll mt-12 bg-white border border-[#e9ecf6] rounded-4xl p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Grain info */}
          <div className="lg:col-span-4 space-y-6 flex flex-col justify-between">
            <div>
              <span className="bg-[#183fad] text-white text-xs font-mono px-3.5 py-1 rounded-full uppercase tracking-wider">
                Micro-Grading
              </span>
              <h2 className="font-anton text-4xl text-[#090909] uppercase leading-none mt-3">
                The Grain & The Mix
              </h2>
              <p className="text-sm leading-relaxed text-[#090909]/75 mt-3">
                void spaces represent mechanical weak spots. Mixing Unichem active micro-silica packings guarantees clinker volume optimizations.
              </p>
            </div>

            <div className="space-y-4 bg-[#e9ecf6]/50 p-5 rounded-2xl border border-[#e9ecf6]">
              {/* Slider 1: Water */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono text-[#090909]/70">
                  <span>Water-Cement (w/c)</span>
                  <span className="font-bold">{waterCement.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0.25"
                  max="0.65"
                  step="0.01"
                  value={waterCement}
                  onChange={(e) => setWaterCement(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-[#abb9de] rounded-lg appearance-none cursor-pointer accent-[#183fad]"
                />
              </div>

              {/* Slider 2: Additive */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono text-[#090909]/70">
                  <span className="text-[#183fad] font-bold">Unichem Co-Poly (%)</span>
                  <span className="text-[#183fad] font-bold">{additive.toFixed(1)}%</span>
                </div>
                <input
                  type="range"
                  min="0.0"
                  max="5.0"
                  step="0.1"
                  value={additive}
                  onChange={(e) => setAdditive(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-[#abb9de] rounded-lg appearance-none cursor-pointer accent-[#183fad]"
                />
              </div>
            </div>
          </div>

          {/* Canvas visualization */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="bg-[#e9ecf6]/40 border border-[#e9ecf6] rounded-3xl p-4 flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-[#090909]/60">Crystalline Web Assembly</span>
                <span className="text-[10px] font-mono text-[#183fad] font-bold">Live Growing</span>
              </div>
              <div className="bg-white rounded-2xl overflow-hidden border border-[#e9ecf6] flex items-center justify-center p-2">
                <canvas ref={hydrationCanvasRef} className="max-w-full rounded" />
              </div>
            </div>
          </div>

          {/* Telemetry Dials */}
          <div className="lg:col-span-3 space-y-4 flex flex-col justify-between">
            <div className="bg-[#183fad] text-white p-5 rounded-3xl space-y-4">
              <span className="text-xs font-mono block border-b border-white/20 pb-2">Mix Telemetry Metrics</span>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono text-white/80">
                  <span>Compressive Strength</span>
                  <span className="font-bold text-[#F1BF0A]">{metrics.strength.toFixed(1)} MPa</span>
                </div>
                <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-[#F1BF0A]" style={{ width: `${(metrics.strength / 120) * 100}%` }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono text-white/80">
                  <span>Crack Resistance</span>
                  <span className="font-bold text-[#F1BF0A]">{metrics.cracking}%</span>
                </div>
                <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-[#F1BF0A]" style={{ width: `${metrics.cracking}%` }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono text-white/80">
                  <span>Slump / Workability</span>
                  <span className="font-bold text-[#F1BF0A]">{metrics.slump} mm</span>
                </div>
                <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-[#F1BF0A]" style={{ width: `${(metrics.slump / 250) * 100}%` }} />
                </div>
              </div>
            </div>

            <div className="border border-[#e9ecf6] bg-[#e9ecf6]/20 p-4 rounded-3xl">
              <span className="block text-[10px] font-mono text-[#090909]/50">Spec Recommendation</span>
              <span className="block text-xs font-bold text-[#183fad] uppercase mt-1 leading-tight">
                {metrics.strength > 90
                  ? "Ultra-High Performance Mix"
                  : "High-Strength Screed"}
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* ----------------------------------------------------
          SECTION 5: THE TRANSFORMATION (Interactive compare slider)
          ---------------------------------------------------- */}
      <section id="transformation" className="reveal-on-scroll mt-12 bg-white border border-[#e9ecf6] rounded-4xl p-6 sm:p-10">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="bg-[#183fad] text-white text-xs font-mono px-3.5 py-1 rounded-full uppercase tracking-wider">
            Waterproof Boundary Comparison
          </span>
          <h2 className="font-anton text-4xl text-[#090909] uppercase leading-none mt-3">
            The Transformation
          </h2>
          <p className="text-xs text-[#090909]/60 mt-2">
            Drag the handle to inspect standard concrete vs polymer waterproofed matrices.
          </p>
        </div>

        <div
          ref={comparisonContainerRef}
          className="relative h-96 w-full rounded-3xl overflow-hidden border border-[#e9ecf6] select-none cursor-ew-resize bg-[#e9ecf6]"
          onMouseDown={() => { isDragging.current = true; }}
          onTouchStart={() => { isDragging.current = true; }}
        >
          {/* Left Side: Standard (Porous) */}
          <div className="absolute inset-0 w-full h-full bg-[#e9ecf6] p-6 flex flex-col justify-between z-0">
            <div className="max-w-xs space-y-2">
              <span className="text-[10px] font-mono text-red-600 bg-red-100 border border-red-200 px-2 py-0.5 rounded-full uppercase">
                Untreated Portland Cement
              </span>
              <h3 className="font-anton text-xl text-[#090909] uppercase">
                Capillary voids & moisture infiltration
              </h3>
              <p className="text-xs text-[#090909]/70 leading-relaxed">
                Water molecules penetrate easily, initiating rust in steel rebar structural frames.
              </p>
            </div>

            <div className="w-full max-w-xs mx-auto aspect-video bg-white/85 rounded-xl border border-red-200/50 p-2 flex items-center justify-center">
              <svg viewBox="0 0 100 100" fill="none" className="w-2/3 h-2/3 text-red-500">
                <path d="M 0,30 L 30,35 L 45,60 L 50,100" stroke="#ff4d4d" strokeWidth="2" />
                <circle cx="10" cy="10" r="3" fill="#183fad" />
                <circle cx="35" cy="20" r="2.5" fill="#183fad" />
                <circle cx="48" cy="55" r="2" fill="#183fad" />
              </svg>
            </div>
            <div className="text-[10px] font-mono text-[#090909]/50">OPC strength limit: ~35 MPa</div>
          </div>

          {/* Right Side: Unichem (Hydrophobic) */}
          <div
            className="absolute inset-y-0 right-0 h-full bg-white border-l-2 border-[#F1BF0A] flex flex-col justify-between overflow-hidden z-10"
            style={{ left: `${sliderPos}%` }}
          >
            <div
              className="absolute inset-y-0 right-0 h-full p-6 flex flex-col justify-between"
              style={{ width: `${comparisonContainerRef.current?.getBoundingClientRect().width}px` }}
            >
              <div className="max-w-xs space-y-2 self-end text-right">
                <span className="text-[10px] font-mono text-[#183fad] bg-[#e9ecf6] border border-[#abb9de] px-2 py-0.5 rounded-full uppercase">
                  Unichem Hydrophobic lattice
                </span>
                <h3 className="font-anton text-xl text-[#090909] uppercase">
                  Crystalline void encapsulation
                </h3>
                <p className="text-xs text-[#090909]/70 leading-relaxed">
                  Active dry polymers lock void pores, permanently repelling sulfate and chloride ions.
                </p>
              </div>

              <div className="w-full max-w-xs mx-auto aspect-video bg-[#e9ecf6]/40 rounded-xl border border-[#abb9de]/30 p-2 flex items-center justify-center self-end">
                <svg viewBox="0 0 100 100" fill="none" className="w-2/3 h-2/3 text-[#183fad]">
                  <circle cx="50" cy="50" r="35" stroke="#F1BF0A" strokeWidth="1" strokeDasharray="3 3" />
                  <path d="M 5,20 C 20,20 20,5 50,5 C 80,5 80,20 95,20" stroke="#183fad" strokeWidth="2.5" />
                </svg>
              </div>
              <div className="text-[10px] font-mono text-[#183fad] text-right">Unichem strength limit: 120+ MPa</div>
            </div>
          </div>

          {/* Handle */}
          <div
            className="absolute inset-y-0 w-8 -ml-4 z-20 flex items-center justify-center pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="w-1.5 h-full bg-[#F1BF0A]" />
            <div className="absolute size-7 rounded-full bg-[#F1BF0A] border-2 border-white flex items-center justify-center shadow-lg">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#090909] animate-pulse">
                <path d="M8 7L3 12L8 17M16 7L21 12L16 17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

        </div>
      </section>

      {/* ----------------------------------------------------
          SECTION 6 & 7: APPLICATION & PERFORMANCE (Technical details)
          ---------------------------------------------------- */}
      <section className="reveal-on-scroll mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Application */}
        <div className="bg-white border border-[#e9ecf6] rounded-4xl p-6 sm:p-10 space-y-4">
          <span className="bg-[#183fad] text-white text-xs font-mono px-3.5 py-1 rounded-full uppercase tracking-wider">
            Precision Rheology
          </span>
          <h3 className="font-anton text-3xl text-[#090909] uppercase">Application Dynamics</h3>
          <p className="text-sm text-[#090909]/75 leading-relaxed">
            Co-polymers adapt fluid viscosity, catering to self-leveling floors or thixotropic vertical spray plaster overlays without overhead sag.
          </p>
          <div className="flex gap-4 pt-2">
            <div className="border-l-2 border-[#F1BF0A] pl-3">
              <span className="text-[10px] font-mono text-[#090909]/50 block">FLOW WINDOW</span>
              <span className="text-sm font-bold text-[#183fad]">180 Minutes</span>
            </div>
            <div className="border-l-2 border-[#183fad] pl-3">
              <span className="text-[10px] font-mono text-[#090909]/50 block">RHEOLOGY INDEX</span>
              <span className="text-sm font-bold text-[#183fad]">94% Stable</span>
            </div>
          </div>
        </div>

        {/* Performance curves */}
        <div className="bg-white border border-[#e9ecf6] rounded-4xl p-6 sm:p-10 space-y-4 flex flex-col justify-between">
          <div>
            <span className="bg-[#183fad] text-white text-xs font-mono px-3.5 py-1 rounded-full uppercase tracking-wider">
              Empirical Metrics
            </span>
            <h3 className="font-anton text-3xl text-[#090909] uppercase">Long-Term Deflection</h3>
          </div>
          <div className="h-20 flex items-end gap-1.5 border-b border-l border-[#e9ecf6] pb-1 pl-1">
            <div className="w-full bg-[#abb9de] h-[15%] rounded-t" />
            <div className="w-full bg-[#abb9de] h-[25%] rounded-t" />
            <div className="w-full bg-[#abb9de] h-[40%] rounded-t" />
            <div className="w-full bg-[#F1BF0A] h-[65%] rounded-t" />
            <div className="w-full bg-[#F1BF0A] h-[95%] rounded-t" />
          </div>
          <div className="flex justify-between text-[9px] font-mono text-[#090909]/50">
            <span>Standard Curing (28D)</span>
            <span className="text-[#183fad] font-bold">Unichem UHPC (124 MPa)</span>
          </div>
        </div>

      </section>

      {/* ----------------------------------------------------
          SECTION 8: ARCHITECTURE (Landmark Case Study)
          ---------------------------------------------------- */}
      <section className="reveal-on-scroll mt-12 bg-white border border-[#e9ecf6] rounded-4xl p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          <div className="lg:col-span-7 aspect-video w-full bg-[#e9ecf6]/40 rounded-3xl border border-[#e9ecf6] relative overflow-hidden flex items-center justify-center">
            {/* Architectural schematic layout diagram */}
            <svg viewBox="0 0 200 120" fill="none" className="w-11/12 h-11/12 text-[#183fad]/10">
              <path d="M 10,100 Q 100,20 190,100" stroke="#183fad" strokeWidth="6" strokeLinecap="round" strokeOpacity="0.8" />
              <path d="M 10,100 Q 100,20 190,100" stroke="#F1BF0A" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1="50" y1="78" x2="100" y2="40" stroke="#183fad" strokeWidth="1" strokeOpacity="0.5" />
              <line x1="150" y1="78" x2="100" y2="40" stroke="#183fad" strokeWidth="1" strokeOpacity="0.5" />
            </svg>
            <div className="absolute top-4 left-4 bg-white/90 border border-[#e9ecf6] px-3 py-1.5 rounded-xl font-mono text-[10px]">
              <span className="text-[#183fad] font-bold">CIVIL PROJECT ST-2</span>
            </div>
            <div className="absolute bottom-4 right-4 text-right">
              <span className="block text-[9px] font-mono text-[#090909]/50">COLUMNLESS SPAN</span>
              <span className="font-anton text-lg uppercase text-[#183fad]">62-Meter Arch Span</span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <span className="bg-[#183fad] text-white text-xs font-mono px-3.5 py-1 rounded-full uppercase tracking-wider">
              Landmark Cases
            </span>
            <h2 className="font-anton text-4xl text-[#090909] uppercase leading-none">
              Tension Arch Viaducts
            </h2>
            <p className="text-sm text-[#090909]/70 leading-relaxed">
              Crystallizing concrete allows architectural marvels to transition safely into realities. Columnless spans rely entirely on the high-deflection limits of Unichem reinforcements.
            </p>
          </div>

        </div>
      </section>

      {/* ----------------------------------------------------
          SECTION 9: MAIN EXPLORE GRID - Exactly styled like the original products grid
          ---------------------------------------------------- */}
      <main id="collection" className="mt-20 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-10">
          <h1 className="font-anton text-5xl/14 md:text-6xl/18 flex-1 text-[#090909]">EXPLORE THE <br className="hidden md:inline" />COLLECTION</h1>
          <div className="flex-1 space-y-4 text-[#090909]/75">
            <p>Advanced chemical admixtures and dry-mix co-polymers. Engineered to withstand sulfate and water weather matrices.</p>

            <a href="#contact" className="inline-flex items-center gap-2 bg-[#F1BF0A] rounded-full py-1.25 pl-1.25 pr-3.5 text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1.5 after:rounded-full after:bg-white after:h-9 after:w-9 hover:after:w-full after:transition-[width,color] after:duration-1600 after:ease-[linear(0,0.029_0.8%,0.13_1.8%,0.908_7.2%,1.051_9.1%,1.112_11.2%,1.116_12.2%,1.106_13.4%,1.007_19.5%,0.987_23.1%,1.001_35%,1)] overflow-hidden hover:after:h-full hover:after:left-0 border border-[#F1BF0A]">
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
        <ul id="product-list" role="list" className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 md:grid-cols-3 mt-10">
          {products.map((product) => (
            <li key={product.name} className="col-span-1 flex flex-col rounded-3xl overflow-hidden bg-[#e9ecf6] border border-[#e9ecf6]/40 hover:border-[#F1BF0A]/50 transition-all duration-300">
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
              <div className="flex flex-1 flex-col px-2 pb-2 bg-[#e9ecf6]">
                <img src={product.image} alt={product.name} className="select-none pointer-events-none w-full shrink-0 rounded-2xl aspect-[4/3] object-cover" />
                <p className="text-[11px] text-[#090909]/60 px-1 pt-2 leading-tight">{product.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </main>

      {/* ----------------------------------------------------
          SECTION 10: CONTACT / REQUEST A QUOTE (Inquiry Form)
          ---------------------------------------------------- */}
      <section id="contact" className="reveal-on-scroll mt-20 bg-white border border-[#e9ecf6] rounded-4xl p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          <div className="lg:col-span-5 space-y-5">
            <span className="bg-[#183fad] text-white text-xs font-mono px-3.5 py-1 rounded-full uppercase tracking-wider">
              Civil Spec Sheets
            </span>
            <h2 className="font-anton text-4xl text-[#090909] uppercase leading-none">
              Request a spec quote
            </h2>
            <p className="text-sm text-[#090909]/70 leading-relaxed">
              Transmit your infrastructure parameters. Our chemists will formulate a custom co-polymer ratio sheet matching your aggregate profiles.
            </p>

            <div className="pt-2 space-y-3">
              <div className="flex items-center gap-2">
                <Database className="size-4.5 text-[#183fad]" />
                <span className="text-xs font-semibold text-[#090909]/80">GLP Registered Laboratory Facilities</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="size-4.5 text-[#183fad]" />
                <span className="text-xs font-semibold text-[#090909]/80">Compliant with ASTM C494 / EN 934-2 standards</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#e9ecf6]/40 border border-[#e9ecf6] p-6 rounded-3xl">
            {formSubmitted ? (
              <div className="h-full min-h-[220px] flex flex-col items-center justify-center text-center space-y-3">
                <Award className="size-12 text-[#F1BF0A] animate-bounce" />
                <h4 className="font-anton text-xl text-[#090909] uppercase">Transmitted Successfully</h4>
                <p className="text-xs text-[#090909]/70">Our laboratory advisors will dispatch batch specs within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Representative Name"
                    className="w-full bg-white border border-[#e9ecf6] rounded-xl px-4 py-2.5 text-xs text-[#090909] focus:outline-none focus:border-[#183fad]"
                  />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Contact Email"
                    className="w-full bg-white border border-[#e9ecf6] rounded-xl px-4 py-2.5 text-xs text-[#090909] focus:outline-none focus:border-[#183fad]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Organization / Agency"
                    className="w-full bg-white border border-[#e9ecf6] rounded-xl px-4 py-2.5 text-xs text-[#090909] focus:outline-none focus:border-[#183fad]"
                  />
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full bg-white border border-[#e9ecf6] rounded-xl px-4 py-2.5 text-xs text-[#090909] focus:outline-none focus:border-[#183fad] font-sans"
                  >
                    <option value="heavy-construction">Heavy Construction</option>
                    <option value="infrastructure">Civil Infrastructure</option>
                    <option value="commercial">Commercial Real Estate</option>
                    <option value="industrial-flooring">Industrial Flooring</option>
                  </select>
                </div>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Environmental exposure parameters (e.g. marine salt sprays, frost load)..."
                  className="w-full bg-white border border-[#e9ecf6] rounded-xl px-4 py-2.5 text-xs text-[#090909] focus:outline-none focus:border-[#183fad] resize-none"
                />

                <button type="submit" className="w-full py-2.5 bg-[#183fad] text-white rounded-xl text-xs font-mono uppercase tracking-wider hover:bg-[#F1BF0A] hover:text-[#090909] transition-all cursor-pointer">
                  Transmit parameters
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* ----------------------------------------------------
          FOOTER: Exactly matching the Mugsy Footer layout
          ---------------------------------------------------- */}
      <footer className="max-w-[92rem] mx-auto bg-[#183fad] text-white px-4 sm:px-9.5 pb-4 mt-20 pt-6 sm:pt-10 rounded-t-4xl relative z-0 overflow-hidden">

        {/* Navigation list in footer */}
        <nav className="-mb-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm/6">
          <a href="#hero" className="hover:text-[#F1BF0A] transition-colors">Home</a>
          <a href="#lab" className="hover:text-[#F1BF0A] transition-colors">Lab</a>
          <a href="#collection" className="hover:text-[#F1BF0A] transition-colors">Collection</a>
          <a href="#contact" className="hover:text-[#F1BF0A] transition-colors">Inquiry</a>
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

    </div>
  );
}
