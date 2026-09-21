import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, Mail, MapPin, Clock, Headphones, ArrowRight } from "lucide-react";
import { buildWhatsAppUrl } from "../utils/whatsapp";

gsap.registerPlugin(ScrollTrigger);

const whatsappIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.859A8.002 8.002 0 0 0 4.015 16.4c.002.078.003.156.007.233L2 22l5.535-1.98A8.002 8.002 0 0 0 20.43 6.43c-2.067-2.067-4.8-3.207-7.717-3.207-.254 0-.509.011-.762.033l-.035.003c-.2.018-.398.044-.596.077l-.043.008-.054.011z" />
  </svg>
);

const contactCards = [
  {
    id: "call",
    label: "CALL US",
    value: "+91 95000 84440",
    description: "Product enquiries & technical support",
    icon: <Phone className="w-6 h-6 text-[#183FAD]" strokeWidth={2.5} />,
    href: "tel:+919500084440",
  },
  {
    id: "whatsapp",
    label: "WHATSAPP US",
    value: "Chat on WhatsApp",
    description: "Quick replies for project requirements",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-[#25D366]">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.859A8.002 8.002 0 0 0 4.015 16.4c.002.078.003.156.007.233L2 22l5.535-1.98A8.002 8.002 0 0 0 20.43 6.43c-2.067-2.067-4.8-3.207-7.717-3.207-.254 0-.509.011-.762.033l-.035.003c-.2.018-.398.044-.596.077l-.043.008-.054.011z" />
      </svg>
    ),
    href: buildWhatsAppUrl(),
  },
  {
    id: "email",
    label: "EMAIL US",
    value: "sales@unichemchennai.com",
    description: "Sales, dealership & partnership enquiries",
    icon: <Mail className="w-6 h-6 text-[#183FAD]" strokeWidth={2.5} />,
    href: "mailto:sales@unichemchennai.com",
  },
];

const infoCards = [
  {
    id: "location",
    title: "OUR LOCATION",
    icon: <MapPin className="w-6 h-6 text-[#183FAD]" strokeWidth={2.5} />,
    lines: [
      "485/2A & 2B, Nandambakkam Village,",
      "Nandambakkam, Kuntrathur,",
      "Chennai - 600069,",
      "Tamil Nadu, India",
    ],
  },
  {
    id: "hours",
    title: "BUSINESS HOURS",
    icon: <Clock className="w-6 h-6 text-[#183FAD]" strokeWidth={2.5} />,
    lines: ["Mon - Sat :", "9:00 AM – 6:00 PM", "Sunday : Closed"],
  },
  {
    id: "email-address",
    title: "EMAIL ADDRESS",
    icon: <Mail className="w-6 h-6 text-[#183FAD]" strokeWidth={2.5} />,
    lines: ["sales@unichemchennai.com", "www.unichemchennai.com"],
  },
  {
    id: "support",
    title: "CUSTOMER SUPPORT",
    icon: <Headphones className="w-6 h-6 text-[#183FAD]" strokeWidth={2.5} />,
    lines: ["Technical guidance,", "dealership & project support."],
  },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([".contact-section-card", ".contact-map-wrapper", ".contact-info-card", ".contact-cta-card"], {
        opacity: 1,
        y: 0,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        ".contact-section-card",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", clearProps: "y,opacity" }
      )
        .fromTo(
          ".contact-map-wrapper",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", clearProps: "y,opacity" },
          "-=0.7"
        )
        .fromTo(
          ".contact-info-card",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", clearProps: "y,opacity" },
          "-=0.6"
        )
        .fromTo(
          ".contact-cta-card",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", clearProps: "y,opacity" },
          "-=0.5"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="max-w-[92rem] mx-auto px-0 sm:px-6 lg:px-8 xl:px-0 mt-8 sm:mt-20 mb-16 sm:mb-20"
    >
      <div
        ref={cardRef}
        className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] shadow-[0_24px_80px_-12px_rgba(24,63,173,0.45)]"
        style={{ background: "linear-gradient(135deg, #0e2a7a 0%, #183FAD 35%, #2D57D8 100%)" }}
      >
        {/* Background layers */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-1/4 -left-1/4 w-[70%] h-[70%] rounded-full opacity-60" style={{background: "radial-gradient(circle, rgba(45,87,216,0.7) 0%, rgba(45,87,216,0) 70%)"}} />
          <div className="absolute top-1/2 -right-1/4 w-[60%] h-[80%] rounded-full opacity-50" style={{background: "radial-gradient(circle, rgba(45,87,216,0.6) 0%, rgba(45,87,216,0) 65%)"}} />
          <div className="absolute bottom-0 left-1/4 w-[50%] h-[60%] rounded-full opacity-40" style={{background: "radial-gradient(circle, rgba(71,112,235,0.5) 0%, rgba(71,112,235,0) 60%)"}} />
          <div className="absolute inset-0 opacity-20" style={{background: "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.12) 40%, rgba(255,255,255,0.04) 50%, transparent 60%)"}} />
          <div className="absolute inset-0 opacity-[0.18]" style={{backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)", backgroundSize: "22px 22px"}} />
          <div className="absolute top-[18%] right-[8%] w-[420px] h-[420px] rounded-full opacity-10" style={{background: "radial-gradient(circle, rgba(255,255,255,0.25) 0%, transparent 70%)"}} />
          <div className="absolute bottom-[20%] left-[4%] w-[300px] h-[300px] rounded-full opacity-10" style={{background: "radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)"}} />
          <div className="absolute top-[40%] left-[35%] w-[140px] h-[140px] rounded-full border border-white/8 opacity-40" />
          <div className="absolute top-[28%] left-[42%] w-[80px] h-[80px] rounded-full border border-white/8 opacity-30" />
          <svg viewBox="0 0 420 360" fill="none" className="absolute -top-[2px] -right-[2px] w-[380px] h-[320px] md:w-[460px] md:h-[380px] opacity-95" preserveAspectRatio="xMaxYMin meet">
            <defs><linearGradient id="yellowBlobGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FFD54F" /><stop offset="100%" stopColor="#FFC107" /></linearGradient></defs>
            <path d="M 420 0 L 420 360 C 380 360 340 340 300 300 C 260 260 240 220 200 200 C 160 180 120 180 80 160 C 40 140 20 100 30 60 C 40 20 80 0 120 0 Z" fill="url(#yellowBlobGrad)" />
            <path d="M 420 0 L 420 260 C 390 260 360 245 330 220 C 300 195 280 160 250 145 C 220 130 190 135 160 120" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" fill="none" />
          </svg>
          <div className="absolute top-[7%] right-[18%] w-3 h-3 rounded-full bg-[#FFC107] opacity-80 shadow-[0_0_12px_#FFC107]" />
          <div className="absolute top-[12%] right-[10%] w-2 h-2 rounded-full bg-[#FFD54F] opacity-70" />
          <div className="absolute top-[22%] right-[26%] w-1.5 h-1.5 rounded-full bg-white opacity-60" />
          <svg viewBox="0 0 1200 220" fill="none" className="absolute bottom-0 left-0 w-full h-auto opacity-[0.10]" preserveAspectRatio="xMidYMax slice">
            <path d="M 220 220 L 220 120 L 180 60 L 180 40 L 260 40 L 260 60 L 220 120 L 220 220 Z" fill="rgba(255,255,255,0.35)" />
            <path d="M 280 220 L 280 140 C 280 130 290 120 300 120 L 300 80 L 260 80 L 260 70 L 340 70 L 340 80 L 300 80 L 300 120 C 310 120 320 130 320 140 L 320 220 Z" fill="rgba(255,255,255,0.25)" />
            <path d="M 380 220 L 380 160 L 350 130 L 350 100 L 410 100 L 410 130 L 380 160 L 380 220 Z" fill="rgba(255,255,255,0.30)" />
            <path d="M 440 220 L 440 150 C 440 135 450 125 460 125 L 460 90 L 430 90 L 430 80 L 490 80 L 490 90 L 460 90 L 460 125 C 470 125 480 135 480 150 L 480 220 Z" fill="rgba(255,255,255,0.22)" />
            <path d="M 520 220 L 520 170 L 490 140 L 490 110 L 550 110 L 550 140 L 520 170 L 520 220 Z" fill="rgba(255,255,255,0.28)" />
            <path d="M 600 220 L 600 130 C 600 115 610 105 620 105 L 620 70 L 590 70 L 590 60 L 650 60 L 650 70 L 620 70 L 620 105 C 630 105 640 115 640 130 L 640 220 Z" fill="rgba(255,255,255,0.20)" />
            <path d="M 680 220 L 680 180 L 650 150 L 650 120 L 710 120 L 710 150 L 680 180 L 680 220 Z" fill="rgba(255,255,255,0.26)" />
            <path d="M 760 220 L 760 150 C 760 135 770 125 780 125 L 780 90 L 750 90 L 750 80 L 810 80 L 810 90 L 780 90 L 780 125 C 790 125 800 135 800 150 L 800 220 Z" fill="rgba(255,255,255,0.18)" />
            <path d="M 840 220 L 840 170 L 810 140 L 810 110 L 870 110 L 870 140 L 840 170 L 840 220 Z" fill="rgba(255,255,255,0.24)" />
            <path d="M 920 220 L 920 130 C 920 115 930 105 940 105 L 940 70 L 910 70 L 910 60 L 970 60 L 970 70 L 940 70 L 940 105 C 950 105 960 115 960 130 L 960 220 Z" fill="rgba(255,255,255,0.16)" />
            <path d="M 1000 220 L 1000 160 L 970 130 L 970 100 L 1030 100 L 1030 130 L 1000 160 L 1000 220 Z" fill="rgba(255,255,255,0.22)" />
          </svg>
          <svg viewBox="0 0 100 100" fill="none" className="absolute top-[16%] left-[38%] w-24 h-24 opacity-30">
            <path d="M 10 50 Q 50 10 90 50" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            <path d="M 10 60 Q 50 20 90 60" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 p-8 sm:p-12 lg:p-16 xl:p-[72px]">
          {/* Two-column layout */}
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Left column - Text & Contact Cards */}
            <div className="w-full lg:w-[40%] flex flex-col">
              <div className="flex items-center gap-4 mb-6 contact-section-card">
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-[#FFC107] uppercase">CONTACT US</span>
                <span className="h-[1px] w-12 sm:w-16 bg-[#FFC107]" />
              </div>

              <div className="relative mb-6 contact-section-card">
                <h2 className="text-4xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-black text-white leading-[1.05] tracking-tight font-[Inter] antialiased">
                  Let's Build<br />With<br /><span className="text-[#FFC107]">Trust</span><br />& Quality.
                </h2>
                <svg viewBox="0 0 80 60" fill="none" className="absolute -right-2 sm:right-0 lg:-right-6 bottom-4 sm:bottom-6 w-16 h-12 sm:w-20 sm:h-14">
                  <path d="M 10 50 C 20 40 35 38 45 42 C 50 44 52 48 50 52 C 48 56 42 58 36 55" stroke="#FFC107" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                  <path d="M 44 38 L 54 44 L 46 52" stroke="#FFC107" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </div>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-[340px] mb-10 contact-section-card">
                For product enquiries, technical assistance, or partnership opportunities—our team is ready to support architects, engineers, contractors, and dealers.
              </p>

              <div
                className="absolute top-[14%] left-[34%] w-16 h-24 opacity-30 hidden lg:block"
                style={{backgroundImage: "radial-gradient(circle, rgba(255,193,7,0.8) 1.5px, transparent 1.5px)", backgroundSize: "10px 10px"}}
              />

              <div className="flex flex-col gap-4">
                {contactCards.map((card) => (
                  <a
                    key={card.id}
                    href={card.href}
                    className="group/contact contact-section-card flex items-center gap-4 p-4 rounded-[20px] bg-[#2D57D8]/35 border border-white/15 backdrop-blur-md shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#2D57D8]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107] focus-visible:ring-offset-2 focus-visible:ring-offset-[#183FAD]"
                    target={card.href.startsWith("http") ? "_blank" : undefined}
                    rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={`${card.label}: ${card.value}`}
                  >
                    <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-md">{card.icon}</div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-[10px] sm:text-[11px] font-bold tracking-[0.18em] text-[#FFC107] uppercase mb-1">{card.label}</span>
                      <span className="block text-white font-bold text-base sm:text-lg break-words [overflow-wrap:anywhere]">{card.value}</span>
                      <span className="block text-white/70 text-xs sm:text-sm mt-0.5">{card.description}</span>
                    </div>
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#FFC107] flex items-center justify-center text-[#090909] shadow-md transition-transform duration-300 group-hover/contact:translate-x-1">
                      <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover/contact:translate-x-1" />
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Right column - Map & Info Cards */}
            <div className="w-full lg:w-[60%] flex flex-col gap-6">
              <div className="contact-map-wrapper relative rounded-[24px] overflow-hidden bg-white shadow-[0_16px_48px_-12px_rgba(0,0,0,0.25)] h-[380px] sm:h-[440px] lg:h-[480px]">
                <iframe
                  title="Unichem Industries Pvt. Ltd. location map"
                  src="https://maps.google.com/maps?q=485%2F2A%20Nandambakkam%20Village%20Kuntrathur%20Chennai%20600069&z=15&output=embed"
                  className="absolute inset-0 w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  aria-label="Google Maps showing Unichem Industries Nandambakkam location"
                />

                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-white rounded-2xl p-4 shadow-[0_8px_30px_rgba(0,0,0,0.15)] max-w-[260px] z-20">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#183FAD]/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-[#183FAD]" strokeWidth={2.5} />
                    </div>
                    <div>
                      <h3 className="text-[#183FAD] font-bold text-sm sm:text-base leading-tight">Unichem Industries Pvt. Ltd.</h3>
                      <p className="text-[#090909]/80 text-xs sm:text-sm leading-snug mt-1">485/2A & 2B, Nandambakkam Village,<br />Kuntrathur, Chennai - 600069<br />Tamil Nadu, India</p>
                      <a href="https://www.google.com/maps/search/?api=1&query=485%2F2A+Nandambakkam+Village+Kuntrathur+Chennai+600069" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#183FAD] text-xs sm:text-sm font-medium mt-2 hover:text-[#2D57D8] transition-colors">
                        View larger map <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {infoCards.map((card) => (
                  <div key={card.id} className="contact-info-card flex flex-col items-start min-w-0 rounded-[20px] bg-[#2D57D8]/30 border border-white/15 backdrop-blur-md p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-[#2D57D8]/45">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md mb-4 shrink-0">{card.icon}</div>
                    <h3 className="text-[10px] sm:text-[11px] font-bold tracking-[0.16em] text-[#FFC107] uppercase mb-2">{card.title}</h3>
                    <div className="text-white text-sm leading-relaxed mb-4 w-full min-w-0 space-y-1">
                      {card.lines.map((line, idx) => (
                        <p
                          key={idx}
                          className="break-words [overflow-wrap:anywhere]"
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                    <div className="mt-auto w-8 h-[2px] rounded-full bg-[#FFC107]" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Social Media Row */}
          <div className="contact-section-card flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 mt-10 lg:mt-12 px-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-[#FFC107] uppercase">Follow Us</span>
              <span className="h-px w-8 bg-[#FFC107]/50" />
            </div>
            <div className="flex items-center gap-3">
              <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white hover:bg-[#FFC107] hover:text-[#090909] hover:border-[#FFC107] transition-all duration-300" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" fillRule="evenodd" /></svg>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white hover:bg-[#FFC107] hover:text-[#090909] hover:border-[#FFC107] transition-all duration-300" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.049 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" /></svg>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white hover:bg-[#FFC107] hover:text-[#090909] hover:border-[#FFC107] transition-all duration-300" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white hover:bg-[#FFC107] hover:text-[#090909] hover:border-[#FFC107] transition-all duration-300" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
              </a>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="contact-cta-card relative mt-6 lg:mt-8 rounded-[24px] overflow-hidden bg-[#0d2670] border border-white/10 shadow-lg">
            <svg viewBox="0 0 1200 160" fill="none" className="absolute bottom-0 left-0 w-full h-auto opacity-[0.08] pointer-events-none" preserveAspectRatio="xMidYMax slice">
              <path d="M 200 160 L 200 100 L 160 60 L 160 40 L 240 40 L 240 60 L 200 100 L 200 160 Z" fill="rgba(255,255,255,0.35)" />
              <path d="M 280 160 L 280 110 C 280 100 290 90 300 90 L 300 60 L 260 60 L 260 50 L 340 50 L 340 60 L 300 60 L 300 90 C 310 90 320 100 320 110 L 320 160 Z" fill="rgba(255,255,255,0.25)" />
              <path d="M 400 160 L 400 120 L 360 90 L 360 60 L 440 60 L 440 90 L 400 120 L 400 160 Z" fill="rgba(255,255,255,0.30)" />
              <path d="M 520 160 L 520 100 C 520 85 530 75 540 75 L 540 40 L 500 40 L 500 30 L 580 30 L 580 40 L 540 40 L 540 75 C 550 75 560 85 560 100 L 560 160 Z" fill="rgba(255,255,255,0.20)" />
              <path d="M 680 160 L 680 110 L 640 80 L 640 50 L 720 50 L 720 80 L 680 110 L 680 160 Z" fill="rgba(255,255,255,0.26)" />
              <path d="M 800 160 L 800 100 C 800 85 810 75 820 75 L 820 40 L 780 40 L 780 30 L 860 30 L 860 40 L 820 40 L 820 75 C 830 75 840 85 840 100 L 840 160 Z" fill="rgba(255,255,255,0.18)" />
              <path d="M 920 160 L 920 110 L 880 80 L 880 50 L 960 50 L 960 80 L 920 110 L 920 160 Z" fill="rgba(255,255,255,0.24)" />
            </svg>

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 p-8 sm:p-10 lg:p-10">
              <div className="flex items-start gap-5 lg:gap-6 flex-1 w-full lg:w-auto">
                <div className="w-1 h-16 sm:h-[72px] rounded-full bg-[#FFC107] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-white leading-[1.2]">Need SKM Product Guidance or a Quote?</h3>
                  <p className="text-white/70 text-sm sm:text-base mt-2 leading-relaxed max-w-[420px]">Whether you need technical guidance, dealership information, or collaboration discussions—we are here to assist with professionalism and dedication.</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
                <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="group/btn flex items-center justify-center gap-3 w-full sm:w-auto bg-[#FFC107] text-[#090909] rounded-full px-8 py-[18px] font-bold text-sm sm:text-[15px] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_8px_24px_rgba(255,193,7,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d2670]" aria-label="Chat with us on WhatsApp">
                  <span className="text-[#090909]">{whatsappIcon}</span>
                  <span>Chat on WhatsApp</span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </a>
                <a href="tel:+919500084440" className="group/btn flex items-center justify-center gap-3 w-full sm:w-auto bg-white text-[#183FAD] rounded-full px-8 py-[18px] font-bold text-sm sm:text-[15px] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_8px_24px_rgba(255,255,255,0.25)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d2670]" aria-label="Call us now">
                  <Phone className="w-5 h-5 text-[#183FAD]" strokeWidth={2.5} />
                  <div className="flex flex-col items-start leading-tight">
                    <span className="text-xs text-[#183FAD]/70 font-medium">Call Now</span>
                    <span>+91 95000 84440</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#183FAD] transition-transform duration-300 group-hover/btn:translate-x-1" />
                </a>
                <a href="mailto:sales@unichemchennai.com" className="group/btn flex items-center justify-center gap-3 w-full sm:w-auto bg-[#2D57D8] text-white rounded-full px-6 sm:px-8 py-[18px] font-bold text-sm sm:text-[15px] transition-all duration-300 hover:scale-[1.02] hover:bg-[#3a67e8] hover:shadow-[0_8px_24px_rgba(45,87,216,0.35)] border border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d2670] min-w-0" aria-label="Email us">
                  <Mail className="w-5 h-5 shrink-0" strokeWidth={2.5} />
                  <div className="flex flex-col items-start leading-tight min-w-0">
                    <span className="text-xs text-white/70 font-medium">Email Us</span>
                    <span className="break-all [overflow-wrap:anywhere] text-left">sales@unichemchennai.com</span>
                  </div>
                  <ArrowRight className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}