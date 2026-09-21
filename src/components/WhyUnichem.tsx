import { Award, FlaskConical, Building2, Users, Droplet, TrendingUp, Clock, ShieldCheck, Leaf } from 'lucide-react';

const stats = [
    { value: "17+", label: "Years\nExperience", icon: Award },
    { value: "15", label: "SKM\nProducts", icon: FlaskConical },
    { value: "SKM", label: "Flagship\nBrand", icon: Building2 },
    { value: "CNI", label: "Chennai\nBased", icon: Users },
];

const trustBadges = [
  { icon: ShieldCheck, label: "QUALITY\nFOCUSED" },
  { icon: Building2, label: "SITE\nREADY" },
  { icon: Award, label: "BUILDER\nPREFERRED" },
  { icon: Leaf, label: "COST\nEFFECTIVE" }
];

const nodes = [
  {
    id: 1,
    title: "Waterproofing\nSystems",
    desc: "Brush Bind & SIL treatments for seepage protection.",
    icon: Droplet,
    pos: { top: 12, left: 50 },
  },
  {
    id: 2,
    title: "Tile\nAdhesives",
    desc: "SB-310 to SB-610 grades for walls, floors & pools.",
    icon: TrendingUp,
    pos: { top: 38, left: 88 },
  },
  {
    id: 3,
    title: "Ready-Mix\nPlasters",
    desc: "Anti-crack & sand-free plasters—just add water.",
    icon: Clock,
    pos: { top: 80, left: 74 },
  },
  {
    id: 4,
    title: "Grouts &\nFillers",
    desc: "Epoxy, cement grouts & crack repair mortars.",
    icon: Leaf,
    pos: { top: 80, left: 26 },
  },
  {
    id: 5,
    title: "Strong Bonds\nStronger Trust",
    desc: "Consistency and ease of use in every bag.",
    icon: ShieldCheck,
    pos: { top: 38, left: 12 },
  }
];

export default function WhyUnichem() {
    return (
        <section className="w-full bg-white py-12 sm:py-16 lg:py-24 overflow-x-hidden max-md:pb-6">
            <div className="mx-auto max-w-[92rem] px-0 sm:px-6 lg:px-8 xl:px-0">
                {/* Main Card */}
                <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-[#183fad] shadow-[0_16px_40px_-12px_rgba(24,63,173,0.28)] ring-1 ring-white/10 min-h-0 lg:min-h-[820px] flex flex-col lg:flex-row">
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
                    <div className="w-full lg:w-[45%] p-6 sm:p-12 lg:p-16 flex flex-col justify-center relative z-10 pb-8 lg:pb-16 lg:-translate-y-5">
                        <div>
                            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-white/80 mb-5">
                                <span className="h-[2px] w-7 rounded-full bg-[#F1BF0A] shadow-[0_0_10px_rgba(241,191,10,0.5)]" />
                                <span>WHY SKM</span>
                            </div>
                            
                            <h2 className="font-anton text-[clamp(2rem,5vw,4.5rem)] leading-[1.08] tracking-[0.02em] text-white mb-6 drop-shadow-lg">
                                Preferred by <br />
                                Architects & <br />
                                <span className="text-[#F1BF0A] drop-shadow-[0_0_15px_rgba(241,191,10,0.3)]">Builders</span>
                            </h2>
                            
                            <p className="text-white/80 text-sm sm:text-[1.05rem] leading-relaxed max-w-[26rem] font-medium">
                                SKM products are preferred by architects, engineers, contractors, and developers for superior performance, consistency, and ease of use—from ready-mix plasters and tile adhesives to grouts and waterproofing systems.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mt-7 sm:mt-8 w-full max-w-[32rem]">
                            {stats.map((stat) => {
                                const Icon = stat.icon;
                                return (
                                    <div key={stat.label} className="flex flex-col items-center">
                                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-blue-300/30 bg-[#0a1f5c]/50 backdrop-blur-sm flex items-center justify-center mb-3 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                                            <Icon className="text-[#F1BF0A] w-5 h-5" strokeWidth={2} />
                                        </div>
                                        <div className="font-anton text-xl sm:text-2xl lg:text-3xl text-white tracking-wide">{stat.value}</div>
                                        <div className="text-xs text-white/70 font-bold mt-1 text-center leading-tight whitespace-pre-line uppercase">{stat.label}</div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Trust Badges */}
                        <div className="mt-6 sm:mt-8 w-full max-w-full overflow-x-auto">
                            <div className="flex items-center border border-[#F1BF0A]/40 rounded-xl px-2 sm:px-4 py-3 bg-transparent backdrop-blur-sm w-fit min-w-0">
                                {trustBadges.map((badge, idx) => {
                                    const BIcon = badge.icon;
                                    return (
                                        <div key={idx} className="flex items-center">
                                            <div className="flex flex-col items-center text-center px-2 sm:px-4 min-w-[64px] sm:min-w-[85px]">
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

                    {/* Right Column — stacked list on small screens, hex diagram on lg+ */}
                    <div className="w-full lg:w-[55%] relative flex items-center justify-center min-h-0 py-6 sm:py-10 lg:py-0 z-10 px-4 sm:px-6 lg:px-0">
                        {/* Mobile / tablet stacked feature list */}
                        <ul className="lg:hidden w-full max-w-lg space-y-3 pb-4">
                            {nodes.map((node) => {
                                const Icon = node.icon;
                                return (
                                    <li
                                        key={node.id}
                                        className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md px-4 py-3.5"
                                    >
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.08]">
                                            <Icon className="text-[#F1BF0A] w-5 h-5" />
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="font-bold text-white text-sm leading-snug whitespace-pre-line tracking-wide">
                                                {node.title}
                                            </h3>
                                            <p className="text-xs text-white/90 leading-relaxed mt-1 font-medium">
                                                {node.desc}
                                            </p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>

                        {/* Desktop hex diagram */}
                        <div className="relative hidden lg:flex w-[600px] h-[650px] items-center justify-center mt-[30px]">
                            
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
                                            className="relative w-[155px] aspect-[866/1000] bg-gradient-to-br from-white/70 via-white/5 to-white/35 group-hover:from-white/90 group-hover:via-white/10 group-hover:to-white/50 p-[1.2px] transition-all duration-500"
                                            style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                                        >
                                            {/* Inner glass content */}
                                            <div 
                                                className="w-full h-full bg-white/[0.02] backdrop-blur-2xl flex flex-col items-center justify-center p-3 text-center transition-all duration-500 shadow-[inset_0_2px_3px_0_rgba(255,255,255,0.45),_inset_0_-2px_3px_0_rgba(255,255,255,0.15),_inset_0_0_12px_rgba(255,255,255,0.05)] group-hover:shadow-[inset_0_2.5px_4px_0_rgba(255,255,255,0.6),_inset_0_-2.5px_4px_0_rgba(255,255,255,0.25),_inset_0_0_15px_rgba(255,255,255,0.1)]"
                                                style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                                            >
                                                <div className="w-10 h-10 rounded-full bg-white/[0.08] backdrop-blur-md flex items-center justify-center mb-2 shadow-[0_0_12px_rgba(241,191,10,0.25),_inset_0_0_8px_rgba(241,191,10,0.15)] border border-white/20 transition-all duration-500 group-hover:scale-105 group-hover:border-white/35 group-hover:shadow-[0_0_18px_rgba(241,191,10,0.4),_inset_0_0_10px_rgba(241,191,10,0.25)]">
                                                    <Icon className="text-[#F1BF0A] w-5 h-5 drop-shadow-[0_0_6px_rgba(241,191,10,0.7)] transition-all duration-500 group-hover:drop-shadow-[0_0_10px_rgba(241,191,10,0.9)]" />
                                                </div>
                                                <span className="font-bold text-white text-xs leading-[1.15] mb-1.5 whitespace-pre-line tracking-wide drop-shadow-md transition-colors duration-500 group-hover:text-white">{node.title}</span>
                                                <span className="text-[0.55rem] text-white/95 leading-[1.3] px-1 font-semibold transition-colors duration-500 group-hover:text-white">{node.desc}</span>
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
