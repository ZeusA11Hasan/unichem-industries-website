import { useEffect } from "react";
import type { RefObject } from "react";
import { Link } from "react-router-dom";
import type { Group } from "three";
import stage from "../assets/stage.png";

interface AboutProps {
    sectionRef: RefObject<HTMLElement | null>;
    bagRef: RefObject<Group | null>;
    /** Ref to the podium landing marker – target for the Hero → About transition */
    stageRef: RefObject<HTMLDivElement | null>;
}

const stats = [
    { value: "17+", label: "Years Experience" },
    { value: "15", label: "SKM Products" },
    { value: "SKM", label: "Flagship Brand" },
    { value: "Chennai", label: "Based Manufacturer" },
];

const curveFill =
    "M1000 0H650C580 0 525 58 505 145C480 255 558 328 652 430C734 519 774 615 748 720C721 830 650 910 590 960C568 978 560 990 555 1000H1000Z";
const curveLine =
    "M650 0C580 0 525 58 505 145C480 255 558 328 652 430C734 519 774 615 748 720C721 830 650 910 590 960C568 978 560 990 555 1000";

export default function AboutUnichem({ sectionRef, bagRef, stageRef }: AboutProps) {
    void bagRef;

    useEffect(() => {
        const root = sectionRef.current;
        if (!root) return;

        const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
            { threshold: 0.18, rootMargin: "0px 0px -10% 0px" },
        );

        nodes.forEach((node) => observer.observe(node));
        return () => observer.disconnect();
    }, [sectionRef]);

    return (
        <section id="about" ref={sectionRef} className="relative w-full bg-white py-18 sm:py-24">
            <div className="mx-auto max-w-[92rem] px-1.5 md:px-0 overflow-x-hidden">
                <div
                    data-reveal
                    className="about-reveal relative isolate overflow-hidden rounded-[36px] text-white shadow-[0_40px_120px_rgba(24,63,173,0.35)] ring-1 ring-white/10"
                >
                    <div className="absolute inset-0 bg-[#183fad]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(241,191,10,0.16),transparent_32%),radial-gradient(circle_at_78%_18%,rgba(255,255,255,0.16),transparent_22%),radial-gradient(circle_at_52%_62%,rgba(69,101,188,0.45),transparent_58%)]" />
                    <div
                        className="absolute inset-0 opacity-25"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
                            backgroundSize: "34px 34px",
                            maskImage: "radial-gradient(circle at 50% 40%, black 58%, transparent 100%)",
                            WebkitMaskImage: "radial-gradient(circle at 50% 40%, black 58%, transparent 100%)",
                        }}
                    />

                    <div className="absolute inset-0 pointer-events-none select-none">
                        <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" className="h-full w-full">
                            <path d={curveFill} fill="#F1BF0A" />
                            <path d={curveLine} fill="none" stroke="#fff6c8" strokeWidth="18" opacity="0.16" />
                            <path d={curveLine} fill="none" stroke="#F1BF0A" strokeWidth="8" opacity="0.6" />
                            <path d={curveLine} fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.95" />
                        </svg>
                    </div>

                    <div className="relative grid min-h-[42rem] md:grid-cols-[1.05fr_0.95fr]">
                        <div className="relative z-10 flex flex-col justify-center gap-6 px-5 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12 lg:px-12">
                            <div className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.4em] text-white/78">
                                <span className="h-[2px] w-7 rounded-full bg-[#F1BF0A]" />
                                <span>ABOUT UNICHEM</span>
                            </div>

                            <div className="max-w-2xl space-y-5">
                                <h2 className="font-anton text-[clamp(2.9rem,6vw,5.8rem)] leading-[1.08] tracking-[0.01em] text-white">
                                    Strong Bonds.
                                    <br />
                                    Stronger <span className="text-[#F1BF0A]">Trust.</span>
                                </h2>

                                <p className="max-w-xl text-base leading-7 text-white/82 sm:text-lg sm:leading-8">
                                    Unichem Industries Pvt. Ltd., with over 17 years of excellence, is a trusted manufacturer of construction chemicals under its flagship brand SKM—delivering advanced, cost-effective, and reliable building material solutions for modern construction.
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-4 pt-1">
                                <Link
                                    to="/products"
                                    className="flex items-center gap-2 bg-[#F1BF0A] rounded-full py-1.5 pl-1.5 pr-4 text-[#090909] whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1.5 after:rounded-full after:bg-white after:h-9 after:w-9 hover:after:w-full after:transition-[width] after:duration-1600 after:ease-[linear(0,0.029_0.8%,0.13_1.8%,0.908_7.2%,1.051_9.1%,1.112_11.2%,1.116_12.2%,1.106_13.4%,1.007_19.5%,0.987_23.1%,1.001_35%,1)] overflow-hidden hover:after:h-full hover:after:left-0 font-medium"
                                >
                                    <div className="rounded-full p-1.5 relative z-10">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                                        </svg>
                                    </div>
                                    <span className="relative z-10">Explore SKM</span>
                                </Link>
                                <p className="text-sm text-white/62">Ready-mix plasters, tile adhesives, grouts & waterproofing systems.</p>
                            </div>
                        </div>



                        <div className="relative z-10 flex min-h-[24rem] items-center justify-center overflow-visible">
                            {/* Sized so the full white podium stays on-screen (900px was clipping right) */}
                            <div className="absolute bottom-[-8px] right-2 sm:right-6 w-[min(520px,92%)] md:w-[560px]">
                                <img
                                    src={stage}
                                    alt="Product Stage"
                                    className="w-full h-auto select-none pointer-events-none"
                                />
                                {/* Landing target — top surface of the white disc */}
                                <div
                                    ref={stageRef}
                                    aria-hidden="true"
                                    data-bag-target="podium"
                                    className="pointer-events-none absolute left-[48%] bottom-[38%] h-4 w-4 -translate-x-1/2"
                                />
                                {/* Width reference so bag matches disc scale */}
                                <div
                                    aria-hidden="true"
                                    data-bag-size="podium"
                                    className="pointer-events-none absolute left-[32%] bottom-[18%] h-[48%] w-[36%]"
                                />
                            </div>
                        </div>
                    </div>

                    <div
                        data-reveal
                        className="relative z-10 mt-5 overflow-hidden rounded-[32px] bg-[#4565bc] px-5 py-4 text-white shadow-[0_22px_70px_rgba(24,63,173,0.24)] ring-1 ring-white/8 sm:px-6 sm:py-5"
                    >
                        <div className="grid gap-4 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-white/12">
                            {stats.map((stat) => (
                                <div key={stat.label} className="flex items-center gap-4 sm:px-4 first:sm:pl-0 last:sm:pr-0">
                                    <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#F1BF0A] shadow-[0_0_24px_rgba(241,191,10,0.08)]">
                                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5">
                                            <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 2.3 6.7 3.7L12 11.7 5.3 8 12 4.3Zm-7 5.1 6 3.3V20l-6-3.3V9.4Zm14 0v7.3L13 20v-8.3l6-3.3Z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div className="text-3xl font-bold tracking-tight text-white">{stat.value}</div>
                                        <div className="text-xs uppercase tracking-[0.28em] text-white/72">{stat.label}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
