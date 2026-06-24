import React from 'react';
import { Award, FlaskConical, Building2, Users, Droplet, TrendingUp, Clock, ShieldCheck, Leaf } from 'lucide-react';

const stats = [
    { value: "15+", label: "Years\nExperience", icon: Award },
    { value: "50+", label: "Premium\nProducts", icon: FlaskConical },
    { value: "1000+", label: "Projects\nCompleted", icon: Building2 },
    { value: "500+", label: "Happy\nClients", icon: Users },
];

const trustBadges = [
  { icon: ShieldCheck, label: "ISO\nCERTIFIED" },
  { icon: Building2, label: "SITE\nTESTED" },
  { icon: Award, label: "INDUSTRY\nPROVEN" },
  { icon: Leaf, label: "ECO\nFRIENDLY" }
];

const nodes = [
  {
    id: 1,
    title: "Waterproofing\nExcellence",
    desc: "Complete protection against water damage.",
    icon: Droplet,
    pos: { top: 12, left: 50 },
  },
  {
    id: 2,
    title: "Enhanced\nStrength",
    desc: "Improves concrete strength and life.",
    icon: TrendingUp,
    pos: { top: 38, left: 88 },
  },
  {
    id: 3,
    title: "Faster Curing &\nApplication",
    desc: "Saves time and increases productivity.",
    icon: Clock,
    pos: { top: 80, left: 74 },
  },
  {
    id: 4,
    title: "Sustainable\nSolutions",
    desc: "Safe for environment, better for the future.",
    icon: Leaf,
    pos: { top: 80, left: 26 },
  },
  {
    id: 5,
    title: "Long Service\nLife",
    desc: "Built for lasting performance.",
    icon: ShieldCheck,
    pos: { top: 38, left: 12 },
  }
];

export default function WhyUnichem() {
    return (
        <section className="w-full bg-white py-16 sm:py-24">
            <div className="mx-auto max-w-[92rem] px-4 md:px-8">
                {/* Main Card */}
                <div className="relative overflow-hidden rounded-[36px] bg-[#183fad] shadow-[0_40px_120px_rgba(24,63,173,0.35)] ring-1 ring-white/10 min-h-[820px] flex flex-col lg:flex-row">
                    {/* Darker base gradient for premium feel */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0f2a7a] via-[#183fad] to-[#0a1f5c]" />
                    
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(241,191,10,0.12),transparent_35%),radial-gradient(circle_at_78%_18%,rgba(59,130,246,0.2),transparent_30%),radial-gradient(circle_at_52%_62%,rgba(69,101,188,0.5),transparent_60%)]" />
                    
                    <div
                        className="absolute inset-0 opacity-30 pointer-events-none"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
                            backgroundSize: "40px 40px",
                            maskImage: "radial-gradient(circle at 50% 50%, black 40%, transparent 100%)",
                            WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 40%, transparent 100%)",
                        }}
                    />
                    
                    {/* Left Column */}
                    <div className="w-full lg:w-[45%] p-8 sm:p-12 lg:p-16 flex flex-col justify-center relative z-10 pb-16 lg:pb-0">
                        <div>
                            <div className="flex items-center gap-3 text-[0.75rem] font-bold uppercase tracking-[0.25em] text-white/80 mb-5">
                                <span className="h-[2px] w-7 rounded-full bg-[#F1BF0A] shadow-[0_0_10px_rgba(241,191,10,0.5)]" />
                                <span>WHY UNICHEM</span>
                            </div>
                            
                            <h2 className="font-anton text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[0.02em] text-white mb-6 drop-shadow-lg">
                                Why Industry <br />
                                Leaders Trust <br />
                                <span className="text-[#F1BF0A] drop-shadow-[0_0_15px_rgba(241,191,10,0.3)]">Unichem</span>
                            </h2>
                            
                            <p className="text-white/80 text-[1.05rem] leading-relaxed max-w-[26rem] font-medium">
                                From the foundation to the finish, our products deliver unmatched reliability at every step.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 mt-12 w-full max-w-[32rem]">
                            {stats.map((stat) => {
                                const Icon = stat.icon;
                                return (
                                    <div key={stat.label} className="flex flex-col items-center">
                                        <div className="w-12 h-12 rounded-full border border-blue-300/30 bg-[#0a1f5c]/50 backdrop-blur-sm flex items-center justify-center mb-3 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                                            <Icon className="text-[#F1BF0A] w-5 h-5" strokeWidth={2} />
                                        </div>
                                        <div className="font-anton text-2xl lg:text-3xl text-white tracking-wide">{stat.value}</div>
                                        <div className="text-[0.65rem] lg:text-[0.7rem] text-white/70 font-bold mt-1 text-center leading-tight whitespace-pre-line uppercase">{stat.label}</div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Trust Badges */}
                        <div className="mt-12 w-fit">
                            <div className="flex items-center border border-[#F1BF0A]/40 rounded-xl px-4 py-3 bg-transparent backdrop-blur-sm">
                                {trustBadges.map((badge, idx) => {
                                    const BIcon = badge.icon;
                                    return (
                                        <div key={idx} className="flex items-center">
                                            <div className="flex flex-col items-center text-center px-3 sm:px-4 min-w-[70px] sm:min-w-[85px]">
                                                <BIcon className="text-[#F1BF0A] w-5 h-5 mb-1.5 drop-shadow-[0_0_4px_rgba(241,191,10,0.3)]" />
                                                <span className="text-white text-[0.55rem] sm:text-[0.6rem] font-bold tracking-wider leading-none whitespace-pre-line uppercase">
                                                    {badge.label}
                                                </span>
                                            </div>
                                            {idx < trustBadges.length - 1 && (
                                                <div className="w-[1px] h-8 bg-white/20" />
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="w-full lg:w-[55%] relative flex items-center justify-center min-h-[600px] lg:min-h-0 py-16 lg:py-0 z-10">
                        <div className="relative w-[340px] h-[450px] sm:w-[480px] sm:h-[550px] lg:w-[600px] lg:h-[650px] flex items-center justify-center lg:mt-[30px]">
                            
                            {/* Network Lines */}
                            <svg className="absolute w-full h-full inset-0 z-0 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                                <path 
                                    d={`M 50,12 L 88,38 L 74,80 L 26,80 L 12,38 Z`} 
                                    fill="none" 
                                    stroke="rgba(96,165,250,0.4)" 
                                    strokeWidth="0.4"
                                    className="drop-shadow-[0_0_8px_rgba(59,130,246,1)]"
                                />
                            </svg>

                            {/* Hexagon Feature Nodes */}
                            {nodes.map((node) => {
                                const Icon = node.icon;
                                return (
                                    <div 
                                        key={node.id}
                                        className="absolute group z-30 flex flex-col items-center transition-all duration-500 hover:scale-105 filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.3)] drop-shadow-[0_0_10px_rgba(255,255,255,0.08)] hover:drop-shadow-[0_20px_35px_rgba(0,0,0,0.4)] hover:drop-shadow-[0_0_18px_rgba(255,255,255,0.15)]"
                                        style={{ top: `${node.pos.top}%`, left: `${node.pos.left}%`, transform: 'translate(-50%, -50%)' }}
                                    >
                                        {/* Outer glowing border */}
                                        <div 
                                            className="relative w-[115px] aspect-[866/1000] sm:w-[135px] lg:w-[155px] bg-gradient-to-br from-white/70 via-white/5 to-white/35 group-hover:from-white/90 group-hover:via-white/10 group-hover:to-white/50 p-[1.2px] transition-all duration-500"
                                            style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                                        >
                                            {/* Inner glass content */}
                                            <div 
                                                className="w-full h-full bg-white/[0.02] backdrop-blur-2xl flex flex-col items-center justify-center p-2 sm:p-3 text-center transition-all duration-500 shadow-[inset_0_2px_3px_0_rgba(255,255,255,0.45),_inset_0_-2px_3px_0_rgba(255,255,255,0.15),_inset_0_0_12px_rgba(255,255,255,0.05)] group-hover:shadow-[inset_0_2.5px_4px_0_rgba(255,255,255,0.6),_inset_0_-2.5px_4px_0_rgba(255,255,255,0.25),_inset_0_0_15px_rgba(255,255,255,0.1)]"
                                                style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                                            >
                                                {/* Icon container with soft glow */}
                                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/[0.08] backdrop-blur-md flex items-center justify-center mb-1.5 sm:mb-2 shadow-[0_0_12px_rgba(241,191,10,0.25),_inset_0_0_8px_rgba(241,191,10,0.15)] border border-white/20 transition-all duration-500 group-hover:scale-105 group-hover:border-white/35 group-hover:shadow-[0_0_18px_rgba(241,191,10,0.4),_inset_0_0_10px_rgba(241,191,10,0.25)]">
                                                    <Icon className="text-[#F1BF0A] w-4 h-4 sm:w-5 sm:h-5 drop-shadow-[0_0_6px_rgba(241,191,10,0.7)] transition-all duration-500 group-hover:drop-shadow-[0_0_10px_rgba(241,191,10,0.9)]" />
                                                </div>
                                                {/* Title & Description text */}
                                                <span className="font-bold text-white text-[0.65rem] sm:text-[0.75rem] leading-[1.15] mb-1 sm:mb-1.5 whitespace-pre-line tracking-wide drop-shadow-md transition-colors duration-500 group-hover:text-white">{node.title}</span>
                                                <span className="text-[0.5rem] sm:text-[0.55rem] text-white/95 leading-[1.3] px-1 font-semibold transition-colors duration-500 group-hover:text-white">{node.desc}</span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

