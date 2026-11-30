"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

interface WatchRelease {
  id: string;
  name: string;
  reference: string;
  price: number;
  deposit: number;
  dialFinish: "Raw Steel" | "Instrument Black" | "Porcelain Matte";
  caseSpec: string;
  movement: string;
  batchStatus: string;
  description: string;
  image: string;
}

const WATCH_RELEASES: WatchRelease[] = [
  {
    id: "ordine-raw-steel",
    name: "The Ordine — Raw Steel",
    reference: "REF. BW-01-RS",
    price: 2800,
    deposit: 750,
    dialFinish: "Raw Steel",
    caseSpec: "39.0mm Brushed 316L Stainless • 46.5mm L2L • 10.8mm",
    movement: "Sellita SW200-1 • Studio Regulated (-1/+3 s/day)",
    batchStatus: "BATCH #07 • 2 ALLOCATIONS OPEN",
    description:
      "Multi-stage sculpted metal dial CNC-milled and hand-finished directly from a solid steel blank. Numerals and central sector geometry sit recessed inside the blank with zero applied markers.",
    image: "/assets/beckwatch/dial-raw-steel.jpg",
  },
  {
    id: "ordine-instrument-black",
    name: "The Ordine — Instrument Black",
    reference: "REF. BW-01-IB",
    price: 2800,
    deposit: 750,
    dialFinish: "Instrument Black",
    caseSpec: "39.0mm Bead-Blasted 316L • 46.5mm L2L • 10.8mm",
    movement: "Sellita SW200-1 • Studio Regulated (-1/+3 s/day)",
    batchStatus: "BATCH #07 • 1 ALLOCATION OPEN",
    description:
      "Deep light-absorbing matte black coating over carved brass-alloy blank, hand-relieved along numeral chamfers to expose warm golden brass reveals under grazing studio light.",
    image: "/assets/beckwatch/dial-instrument-black.jpg",
  },
  {
    id: "ordine-porcelain-matte",
    name: "The Ordine — Porcelain Matte",
    reference: "REF. BW-01-PM",
    price: 2800,
    deposit: 750,
    dialFinish: "Porcelain Matte",
    caseSpec: "39.0mm Satin 316L Stainless • 46.5mm L2L • 10.8mm",
    movement: "Sellita SW200-1 • Studio Regulated (-1/+3 s/day)",
    batchStatus: "BATCH #08 • BUILD QUEUE OPEN",
    description:
      "Crisp matte porcelain lacquer baked onto a deep-milled metal sector blank. Paired with heat-blued steel hands regulated in-house across five chronometric positions.",
    image: "/assets/beckwatch/dial-porcelain-matte.jpg",
  },
  {
    id: "meridian-sector",
    name: "The Meridian — Sector Relief",
    reference: "REF. BW-02-SR",
    price: 2650,
    deposit: 700,
    dialFinish: "Raw Steel",
    caseSpec: "39.0mm Architectural 316L • 46.0mm L2L • 10.4mm",
    movement: "Sellita SW200-1 • 28,800 vph (4 Hz)",
    batchStatus: "NEXT STUDIO RELEASE",
    description:
      "Restrained 39mm case engineered to frame the concentric carved sector dial without competing with it. Features boxed sapphire crystal and exhibition caseback.",
    image: "/assets/beckwatch/hero-ordine-watch.jpg",
  },
  {
    id: "studio-commission-blank",
    name: "1-of-1 Studio Commission — Custom Blank",
    reference: "REF. BW-00-1OF1",
    price: 3400,
    deposit: 950,
    dialFinish: "Instrument Black",
    caseSpec: "39.0mm 316L or Grade 5 Titanium • Custom Lugs",
    movement: "Sellita SW200-1 Top Grade • Custom Rotor Engraving",
    batchStatus: "1 SLOT / QUARTER",
    description:
      "Individually machined, hand-engraved, painted, and assembled from scratch in Carlos Arroyo's Texas studio. Includes direct dial geometry consultation.",
    image: "/assets/beckwatch/watchmaker-bench-tools.jpg",
  },
];

export default function BeckWatchStorefront() {
  const [isVaultOpen, setIsVaultOpen] = useState(false);
  const [selectedWatch, setSelectedWatch] = useState<WatchRelease>(WATCH_RELEASES[0]);
  const [selectedStrap, setSelectedStrap] = useState<"cordovan" | "bridle" | "steel">("cordovan");
  const [paymentMode, setPaymentMode] = useState<"deposit" | "full">("deposit");
  const [casebackText, setCasebackText] = useState<string>("TEXAS 2026");

  // Simulator 1: 60 FPS Carved Dial & Brass Reveal Loupe
  const [dialMode, setDialMode] = useState<"Raw Steel" | "Instrument Black" | "Porcelain Matte">("Instrument Black");
  const [lightAngleDeg, setLightAngleDeg] = useState<number>(42);
  const [loupeZoom, setLoupeZoom] = useState<boolean>(false);
  const dialCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Simulator 2: Sellita SW200-1 Studio Regulation & 39mm Wrist Caliper
  const [regulationMode, setRegulationMode] = useState<"studio" | "factory">("studio");
  const [wristCircumferenceIn, setWristCircumferenceIn] = useState<number>(6.75);
  const timegrapherCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Simulator 1 Renderer: 60 FPS Carved Metal Dial with Dynamic Light & 4 Hz Seconds Sweep
  useEffect(() => {
    const canvas = dialCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const startTime = performance.now();

    const draw = (now: number) => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const baseR = Math.min(w, h) * 0.42;

      ctx.fillStyle = "#08090B";
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      if (loupeZoom) {
        ctx.translate(cx, cy);
        ctx.scale(1.85, 1.85);
        ctx.translate(-cx * 1.15, -cy * 0.72);
      }

      // Case Bezel (Brushed 316L Steel)
      const bezelGrad = ctx.createLinearGradient(cx - baseR, cy - baseR, cx + baseR, cy + baseR);
      bezelGrad.addColorStop(0, "#8B919C");
      bezelGrad.addColorStop(0.35, "#D8DCE3");
      bezelGrad.addColorStop(0.65, "#4E535D");
      bezelGrad.addColorStop(1, "#9EA4B0");
      ctx.beginPath();
      ctx.arc(cx, cy, baseR + 20, 0, Math.PI * 2);
      ctx.fillStyle = bezelGrad;
      ctx.fill();

      // Inner Rehaut Shadow
      ctx.beginPath();
      ctx.arc(cx, cy, baseR + 4, 0, Math.PI * 2);
      ctx.fillStyle = "#121418";
      ctx.fill();

      // Dial Blank Surface Color
      const lightRad = (lightAngleDeg * Math.PI) / 180;
      const lx = Math.cos(lightRad) * baseR * 0.6;
      const ly = Math.sin(lightRad) * baseR * 0.6;
      const dialGrad = ctx.createRadialGradient(cx + lx, cy + ly, 12, cx, cy, baseR);

      if (dialMode === "Raw Steel") {
        dialGrad.addColorStop(0, "#B8BEC8");
        dialGrad.addColorStop(0.55, "#7F858F");
        dialGrad.addColorStop(1, "#494D55");
      } else if (dialMode === "Instrument Black") {
        dialGrad.addColorStop(0, "#2A2D34");
        dialGrad.addColorStop(0.6, "#16181C");
        dialGrad.addColorStop(1, "#0C0D10");
      } else {
        dialGrad.addColorStop(0, "#FAF8F3");
        dialGrad.addColorStop(0.65, "#EBE6DB");
        dialGrad.addColorStop(1, "#CFC8B8");
      }

      ctx.beginPath();
      ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
      ctx.fillStyle = dialGrad;
      ctx.fill();

      // Recessed CNC-Carved Sector Track (0.45mm trench)
      const sectorR = baseR * 0.72;
      ctx.beginPath();
      ctx.arc(cx, cy, sectorR, 0, Math.PI * 2);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = dialMode === "Porcelain Matte" ? "#A69E8E" : "#C89D5C";
      ctx.stroke();

      // Inner Carved Crosshair Geometry
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 0.42, 0, Math.PI * 2);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle =
        dialMode === "Instrument Black"
          ? "rgba(200,157,92,0.55)"
          : dialMode === "Porcelain Matte"
          ? "rgba(40,42,48,0.28)"
          : "rgba(255,255,255,0.35)";
      ctx.stroke();

      // 60 Carved Minute Indices & 12 Machined Hour Trenches
      for (let i = 0; i < 60; i++) {
        const ang = (i * Math.PI) / 30 - Math.PI / 2;
        const isHour = i % 5 === 0;
        const rOuter = baseR * 0.93;
        const rInner = isHour ? baseR * 0.80 : baseR * 0.88;

        // Shadow wall inside carved trench
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * rInner + Math.cos(lightRad) * 1.2, cy + Math.sin(ang) * rInner + Math.sin(lightRad) * 1.2);
        ctx.lineTo(cx + Math.cos(ang) * rOuter + Math.cos(lightRad) * 1.2, cy + Math.sin(ang) * rOuter + Math.sin(lightRad) * 1.2);
        ctx.lineWidth = isHour ? 3.5 : 1.2;
        ctx.strokeStyle = dialMode === "Porcelain Matte" ? "rgba(0,0,0,0.25)" : "rgba(0,0,0,0.8)";
        ctx.stroke();

        // Exposed Brass/Metal Reveal inside carved index
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * rInner, cy + Math.sin(ang) * rInner);
        ctx.lineTo(cx + Math.cos(ang) * rOuter, cy + Math.sin(ang) * rOuter);
        ctx.lineWidth = isHour ? 2.5 : 1.0;
        ctx.strokeStyle =
          dialMode === "Instrument Black"
            ? "#C89D5C"
            : dialMode === "Raw Steel"
            ? "#EDEAE5"
            : "#1E222A";
        ctx.stroke();
      }

      // Carved Arabic Cardinal Numerals (12, 3, 6, 9)
      ctx.font = '700 22px "Cormorant Garamond", serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const numColor =
        dialMode === "Instrument Black" ? "#DFBA82" : dialMode === "Raw Steel" ? "#14161A" : "#1C1E24";
      ctx.fillStyle = numColor;
      ctx.fillText("12", cx, cy - baseR * 0.57);
      ctx.fillText("3", cx + baseR * 0.57, cy);
      ctx.fillText("6", cx, cy + baseR * 0.57);
      ctx.fillText("9", cx - baseR * 0.57, cy);

      // Brand Wordmark Engraved
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillStyle = dialMode === "Porcelain Matte" ? "#3A3E48" : "#C89D5C";
      ctx.fillText("BECK WATCH CO.", cx, cy - baseR * 0.24);
      ctx.font = '500 8px "JetBrains Mono", monospace';
      ctx.fillStyle = dialMode === "Porcelain Matte" ? "#686E7A" : "#8A909E";
      ctx.fillText("ORDINE // TEXAS", cx, cy + baseR * 0.24);

      // Hands (28,800 vph = 8 Hz stepped sweep on seconds hand)
      const elapsedSec = (now - startTime) / 1000;
      const steppedSec = Math.floor(elapsedSec * 8) / 8; // Authentic 4Hz / 8 ticks per sec
      const secAngle = (steppedSec * Math.PI) / 30 - Math.PI / 2;
      const minAngle = ((10 + steppedSec / 60) * Math.PI) / 30 - Math.PI / 2;
      const hourAngle = ((10 + 10 / 60) * Math.PI) / 6 - Math.PI / 2;

      const handColor = dialMode === "Porcelain Matte" ? "#1D3557" : "#F3EFE6";

      // Hour Hand
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(hourAngle);
      ctx.beginPath();
      ctx.moveTo(-14, 0);
      ctx.lineTo(baseR * 0.52, -3);
      ctx.lineTo(baseR * 0.56, 0);
      ctx.lineTo(baseR * 0.52, 3);
      ctx.closePath();
      ctx.fillStyle = handColor;
      ctx.fill();
      ctx.restore();

      // Minute Hand
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(minAngle);
      ctx.beginPath();
      ctx.moveTo(-18, 0);
      ctx.lineTo(baseR * 0.78, -2.2);
      ctx.lineTo(baseR * 0.84, 0);
      ctx.lineTo(baseR * 0.78, 2.2);
      ctx.closePath();
      ctx.fillStyle = handColor;
      ctx.fill();
      ctx.restore();

      // Sweep Seconds Hand (8 ticks/sec Sellita SW200-1)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(secAngle);
      ctx.beginPath();
      ctx.moveTo(-24, 0);
      ctx.lineTo(baseR * 0.88, 0);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = "#C89D5C";
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#C89D5C";
      ctx.fill();
      ctx.restore();

      ctx.restore();

      // Optical Loupe Ring Overlay if active
      if (loupeZoom) {
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(w, h) * 0.45, 0, Math.PI * 2);
        ctx.lineWidth = 8;
        ctx.strokeStyle = "#C89D5C";
        ctx.stroke();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [dialMode, lightAngleDeg, loupeZoom]);

  // Simulator 2 Renderer: Timegrapher Beat Trace (60 FPS)
  useEffect(() => {
    const canvas = timegrapherCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let offset = 0;

    const drawTrace = () => {
      offset += 1.2;
      const w = canvas.width;
      const h = canvas.height;

      ctx.fillStyle = "#07080A";
      ctx.fillRect(0, 0, w, h);

      // Grid lines
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      for (let y = 20; y < h; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Center zero-drift reference line
      ctx.strokeStyle = "rgba(200,157,92,0.35)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Beat dots (Studio Regulated = tight flat line; Factory = upward/downward drift + beat split)
      const numDots = 70;
      for (let i = 0; i < numDots; i++) {
        const x = (i / numDots) * w;
        const slope = regulationMode === "studio" ? 0.04 : 0.42;
        const jitter = regulationMode === "studio" ? Math.sin(i + offset * 0.1) * 1.2 : Math.sin(i * 1.7 + offset * 0.2) * 5.5;
        const beatSplit = regulationMode === "studio" ? 0.8 : i % 2 === 0 ? 5.5 : -5.5;
        const y = h / 2 - (x - w / 2) * slope * 0.35 + jitter + beatSplit;

        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fillStyle = regulationMode === "studio" ? "#10B981" : "#F59E0B";
        ctx.fill();
      }

      animId = requestAnimationFrame(drawTrace);
    };

    animId = requestAnimationFrame(drawTrace);
    return () => cancelAnimationFrame(animId);
  }, [regulationMode]);

  // Wrist Span Telemetry (39mm case, 46.5mm lug-to-lug)
  // Average flat top of wrist width in mm = wristCircumferenceIn * 25.4 * 0.34
  const wristTopMm = wristCircumferenceIn * 25.4 * 0.34;
  const lugSpanRatio = Math.round((46.5 / wristTopMm) * 100);
  const strapAddonPrice = selectedStrap === "steel" ? 190 : 0;
  const totalAmount = (paymentMode === "deposit" ? selectedWatch.deposit : selectedWatch.price) + strapAddonPrice;

  return (
    <div className="relative min-h-screen bg-[#0B0C0E] text-[#F2EFE9]">
      {/* TOP HOROLOGICAL TELEMETRY RIBBON */}
      <div className="border-b border-[#20232B] bg-[#0F1115] px-4 py-2.5 text-xs font-mono text-[#8E93A2]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-[#C89D5C]">
              <span className="inline-block h-2 w-2 rounded-full bg-[#10B981] animate-pulse"></span>
              TEXAS STUDIO ACTIVE // CARLOS ARROYO
            </span>
            <span className="hidden sm:inline text-[#3F4452]">•</span>
            <span className="hidden sm:inline">CALIBER: SWISS SELLITA SW200-1</span>
            <span className="hidden md:inline text-[#3F4452]">•</span>
            <span className="hidden md:inline">DIALS: CNC MILLED & HAND-CARVED</span>
          </div>
          <div className="flex items-center gap-3 text-[11px]">
            <span className="text-[#C89D5C]">BATCH #07: 3 ALLOCATIONS OPEN</span>
            <span className="text-[#3F4452]">•</span>
            <span>$0 INSURED FEDEX PRIORITY</span>
          </div>
        </div>
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#1D2028] bg-[#0B0C0E]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/beckwatch" className="group">
            <span className="font-['Cormorant_Garamond'] text-2xl font-bold tracking-[0.14em] text-white group-hover:text-[#C89D5C] transition-colors">
              BECK WATCH CO.
            </span>
            <span className="block font-mono text-[10px] tracking-widest text-[#7E8494]">
              TEXAS INDEPENDENT HOROLOGY // CARLOS ARROYO
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 font-mono text-xs uppercase tracking-wider text-[#9DA3B3]">
            <a href="#dial" className="hover:text-[#C89D5C] transition-colors">
              Carved Dial Loupe (60 FPS)
            </a>
            <a href="#movement" className="hover:text-[#C89D5C] transition-colors">
              SW200-1 Regulation
            </a>
            <a href="#vault" className="hover:text-[#C89D5C] transition-colors">
              Studio Releases
            </a>
          </nav>

          <button
            onClick={() => setIsVaultOpen(true)}
            className="min-h-[48px] rounded-sm bg-[#C89D5C] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-[#D8AE6E] active:scale-[0.98] transition-all"
          >
            RESERVE ALLOCATION (${selectedWatch.deposit})
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative border-b border-[#1D2028] pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 border border-[#3B2E1E] bg-[#19140E] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#DFBA82] mb-6">
                <span>ORDINE COLLECTION // $2,800 USD</span>
                <span className="text-[#5C4930]">•</span>
                <span>SWISS MECHANICAL</span>
              </div>

              <h1 className="font-['Cormorant_Garamond'] text-4xl font-bold tracking-tight text-white sm:text-6xl leading-[1.06]">
                SCULPTED OUT OF SOLID METAL. <br />
                <span className="text-[#C89D5C] italic">NEVER PRINTED. NEVER GLUED.</span>
              </h1>

              <p className="mt-6 text-base text-[#A5AAB6] sm:text-lg leading-relaxed max-w-2xl">
                Every Beck Watch Co. dial starts as a raw metal blank in Carlos Arroyo&apos;s Texas studio.
                Numerals, indices, and architectural sectors are milled and hand-engraved directly into
                the dial plate, revealing warm brass and brushed steel beneath matte finishes—housed inside
                a restrained 39mm case powered by a studio-regulated Swiss Sellita SW200-1 automatic.
              </p>

              {/* Above-the-Fold Chronometric Proof */}
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 border-y border-[#1D2028] py-5 font-mono text-xs">
                <div>
                  <span className="block text-[10px] text-[#7B8190] uppercase">DIAL RELIEF</span>
                  <span className="font-bold text-white">0.45mm Solid Carved</span>
                </div>
                <div>
                  <span className="block text-[10px] text-[#7B8190] uppercase">TIMING ACCURACY</span>
                  <span className="font-bold text-[#10B981]">-1 / +3 sec/day</span>
                </div>
                <div>
                  <span className="block text-[10px] text-[#7B8190] uppercase">CASE PROFILE</span>
                  <span className="font-bold text-white">39.0mm × 10.8mm</span>
                </div>
                <div>
                  <span className="block text-[10px] text-[#7B8190] uppercase">STUDIO DIRECT</span>
                  <span className="font-bold text-[#C89D5C]">$2,800 USD</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setIsVaultOpen(true)}
                  className="min-h-[48px] rounded-sm bg-[#C89D5C] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-[#D8AE6E] transition-all"
                >
                  RESERVE ORDINE — $750 DEPOSIT
                </button>
                <a
                  href="#dial"
                  className="min-h-[48px] inline-flex items-center rounded-sm border border-[#2B303C] bg-[#12141A] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#D0D5E0] hover:border-[#C89D5C] transition-all"
                >
                  INSPECT CARVED DIAL LOUPE ↓
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#242834] bg-[#101218] p-3">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#08090C]">
                  <Image
                    src="/assets/beckwatch/hero-ordine-watch.jpg"
                    alt="Beck Watch Co. Ordine Mechanical Watch"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute top-4 left-4 border border-[#C89D5C]/60 bg-black/85 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#C89D5C]">
                    REF. BW-01 // TEXAS STUDIO BATCH #07
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 border border-[#282C38] bg-black/90 p-3.5 font-mono text-xs">
                    <div className="flex justify-between font-bold text-white">
                      <span>THE ORDINE — SCULPTED DIAL</span>
                      <span className="text-[#C89D5C]">$2,800 USD</span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#8E94A4]">
                      Sellita SW200-1 • 38-hour reserve • Hand-carved metal dial blank
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SIMULATOR 01 // 60 FPS CARVED DIAL & BRASS REVEAL LOUPE */}
      <section id="dial" className="border-b border-[#1D2028] bg-[#0D0F13] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C89D5C]">
              [ENGINE 01 // 60 FPS HOROLOGICAL OPTICS]
            </span>
            <h2 className="mt-2 font-['Cormorant_Garamond'] text-3xl font-bold text-white sm:text-4xl">
              MULTI-STAGE CARVED DIAL & BRASS REVEAL CALIPER
            </h2>
            <p className="mt-3 text-base text-[#9FA4B2]">
              Switch between Carlos Arroyo&apos;s three signature *Ordine* dial executions, rotate the studio
              light incidence angle, and engage the 20x loupe to see how 0.45mm CNC-milled indices catch
              shadows at 28,800 vibrations per hour (8 ticks/sec).
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 border border-[#232734] bg-[#08090B] p-4">
              <div className="flex items-center justify-between border-b border-[#1D202A] pb-3 mb-3 font-mono text-[11px] text-[#858B9A]">
                <span className="text-[#C89D5C]">LIVE 4 HZ (28,800 VPH) SWEEP</span>
                <span>LIGHT ANGLE: {lightAngleDeg}° // {loupeZoom ? "20X LOUPE ACTIVE" : "1X STUDIO VIEW"}</span>
              </div>
              <div className="relative aspect-square w-full max-w-[500px] mx-auto">
                <canvas ref={dialCanvasRef} width={500} height={500} className="w-full h-full block" />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              {/* Dial Finish Switcher */}
              <div className="border border-[#232734] bg-[#101218] p-5">
                <span className="block font-mono text-xs font-bold uppercase text-white mb-3">
                  1. SCULPTED METAL DIAL EXECUTION
                </span>
                <div className="grid grid-cols-1 gap-2.5">
                  {(["Instrument Black", "Raw Steel", "Porcelain Matte"] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setDialMode(mode)}
                      className={`min-h-[48px] px-4 py-3 text-left font-mono text-xs border transition-all ${
                        dialMode === mode
                          ? "border-[#C89D5C] bg-[#1E1810] text-[#EED2A4] font-bold"
                          : "border-[#1E222D] bg-[#0B0C10] text-[#848A99]"
                      }`}
                    >
                      {mode} — {mode === "Instrument Black" ? "Brass Reveal Chamfers" : mode === "Raw Steel" ? "Brushed Bare Metal" : "Ceramic Matte Lacquer"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Studio Light Angle Slider */}
              <div className="border border-[#232734] bg-[#101218] p-5">
                <div className="flex justify-between font-mono text-xs">
                  <span className="font-bold uppercase text-white">2. GRAZING LIGHT INCIDENCE</span>
                  <span className="text-[#C89D5C] font-bold">{lightAngleDeg}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={lightAngleDeg}
                  onChange={(e) => setLightAngleDeg(Number(e.target.value))}
                  className="mt-3 w-full accent-[#C89D5C] cursor-pointer"
                />
              </div>

              {/* 20x Loupe Toggle */}
              <button
                onClick={() => setLoupeZoom(!loupeZoom)}
                className={`w-full min-h-[48px] py-3.5 font-mono text-xs font-bold uppercase tracking-wider border transition-all ${
                  loupeZoom
                    ? "border-[#C89D5C] bg-[#C89D5C] text-black"
                    : "border-[#2B303C] bg-[#141720] text-white hover:border-[#C89D5C]"
                }`}
              >
                {loupeZoom ? "EXIT 20X JEWELER'S LOUPE" : "ENGAGE 20X CARVED TRENCH LOUPE"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SIMULATOR 02 // SELLITA SW200-1 TIMEGRAPHER & 39MM WRIST CALIPER */}
      <section id="movement" className="border-b border-[#1D2028] bg-[#0B0C0E] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Timegrapher Regulation */}
            <div className="lg:col-span-6 border border-[#232734] bg-[#101218] p-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C89D5C]">
                [ENGINE 02 // STUDIO REGULATION]
              </span>
              <h3 className="mt-2 font-['Cormorant_Garamond'] text-2xl font-bold text-white">
                SELLITA SW200-1 TIMEGRAPHER TRACE
              </h3>
              <p className="mt-2 text-sm text-[#989EAD]">
                Factory-grade movements leave Switzerland at ±12 sec/day. Carlos Arroyo regulates every
                balance wheel in-house across 5 positions to achieve chronometer-grade stability.
              </p>

              <div className="mt-5 border border-[#1E222D] bg-[#07080A] p-3">
                <canvas ref={timegrapherCanvasRef} width={520} height={180} className="w-full h-[180px] block" />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  onClick={() => setRegulationMode("studio")}
                  className={`min-h-[48px] p-3 text-left font-mono text-xs border ${
                    regulationMode === "studio"
                      ? "border-[#10B981] bg-[#0E1E19] text-[#A7F3D0]"
                      : "border-[#1E222D] bg-[#0B0C10] text-[#7D8392]"
                  }`}
                >
                  <span className="block font-bold">Beck Studio Regulated</span>
                  <span className="text-[10px]">-1 / +3 s/day • 0.1ms beat error</span>
                </button>
                <button
                  onClick={() => setRegulationMode("factory")}
                  className={`min-h-[48px] p-3 text-left font-mono text-xs border ${
                    regulationMode === "factory"
                      ? "border-[#F59E0B] bg-[#1F180D] text-[#FDE68A]"
                      : "border-[#1E222D] bg-[#0B0C10] text-[#7D8392]"
                  }`}
                >
                  <span className="block font-bold">Standard Factory Spec</span>
                  <span className="text-[10px]">±12 s/day • 0.6ms beat error</span>
                </button>
              </div>
            </div>

            {/* 39mm Wrist Span Caliper */}
            <div className="lg:col-span-6 border border-[#232734] bg-[#101218] p-6 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C89D5C]">
                  [ENGINE 03 // ERGONOMIC FIT]
                </span>
                <h3 className="mt-2 font-['Cormorant_Garamond'] text-2xl font-bold text-white">
                  39.0MM CASE WRIST-SPAN CALIPER
                </h3>
                <p className="mt-2 text-sm text-[#989EAD]">
                  Verify lug-to-lug (46.5mm) proportion across your exact wrist circumference before ordering.
                </p>

                <div className="mt-6 border border-[#1E222D] bg-[#090B0E] p-5 font-mono text-xs space-y-4">
                  <div className="flex justify-between">
                    <span className="text-white font-bold">WRIST CIRCUMFERENCE</span>
                    <span className="text-[#C89D5C] font-bold">{wristCircumferenceIn.toFixed(2)}&quot;</span>
                  </div>
                  <input
                    type="range"
                    min="5.75"
                    max="8.00"
                    step="0.25"
                    value={wristCircumferenceIn}
                    onChange={(e) => setWristCircumferenceIn(Number(e.target.value))}
                    className="w-full accent-[#C89D5C] cursor-pointer"
                  />

                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#1D202A]">
                    <div>
                      <span className="block text-[10px] text-[#787E8E]">ESTIMATED WRIST FLAT</span>
                      <span className="font-bold text-white">{wristTopMm.toFixed(1)} mm</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#787E8E]">LUG-TO-WRIST RATIO</span>
                      <span className={`font-bold ${lugSpanRatio <= 88 ? "text-[#10B981]" : "text-[#F59E0B]"}`}>
                        {lugSpanRatio}% ({lugSpanRatio <= 88 ? "ZERO OVERHANG" : "BOLD PRESENCE"})
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 border border-[#1E232E] bg-[#0A0C10] p-4 font-mono text-[11px] text-[#9298A8]">
                ✓ Ideal anatomical range is 68%–86% lug coverage so curved lugs hug the wrist bone cleanly.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STUDIO RELEASES VAULT */}
      <section id="vault" className="border-b border-[#1D2028] bg-[#0D0F13] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1E222D] pb-6">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C89D5C]">
                [DIRECT STUDIO ALLOCATIONS]
              </span>
              <h2 className="mt-2 font-['Cormorant_Garamond'] text-3xl font-bold text-white sm:text-4xl">
                TEXAS BENCH RELEASES
              </h2>
            </div>
            <span className="font-mono text-xs text-[#888E9E]">
              SMALL-BATCH PRODUCTION • DIRECT FROM CARLOS ARROYO
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {WATCH_RELEASES.map((watch) => (
              <div
                key={watch.id}
                className="group border border-[#1F232F] bg-[#0A0C10] hover:border-[#C89D5C] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#07080B]">
                    <Image
                      src={watch.image}
                      alt={watch.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-black/85 border border-[#C89D5C]/60 px-2.5 py-1 font-mono text-[10px] text-[#C89D5C]">
                      {watch.batchStatus}
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="font-mono text-[10px] text-[#7B8190]">{watch.reference}</span>
                    <h3 className="mt-1 font-['Cormorant_Garamond'] text-xl font-bold text-white">
                      {watch.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#8E94A4] leading-relaxed">{watch.description}</p>
                    <div className="mt-4 pt-3 border-t border-[#1A1D26] font-mono text-[11px] text-[#A2A8B8]">
                      <div>{watch.caseSpec}</div>
                      <div className="text-[#C89D5C] mt-0.5">{watch.movement}</div>
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    onClick={() => {
                      setSelectedWatch(watch);
                      setDialMode(watch.dialFinish);
                      setIsVaultOpen(true);
                    }}
                    className="w-full min-h-[48px] rounded-sm border border-[#C89D5C] bg-[#C89D5C]/10 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#E8C58E] hover:bg-[#C89D5C] hover:text-black transition-all"
                  >
                    CONFIGURE ALLOCATION — ${watch.price.toLocaleString()}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLIDE-OUT STUDIO ALLOCATION DRAWER */}
      {isVaultOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsVaultOpen(false)} />
          <div className="fixed inset-y-0 right-0 flex max-w-full pl-8">
            <div className="w-screen max-w-md bg-[#0E1016] border-l border-[#242938] p-6 overflow-y-auto shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#1E232F] pb-4">
                <div>
                  <span className="font-mono text-[10px] text-[#C89D5C] uppercase">TEXAS STUDIO ALLOCATION</span>
                  <h3 className="font-['Cormorant_Garamond'] text-2xl font-bold text-white">
                    {selectedWatch.name}
                  </h3>
                </div>
                <button
                  onClick={() => setIsVaultOpen(false)}
                  className="min-h-[48px] min-w-[48px] flex items-center justify-center text-[#8B91A0] hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="mt-6 space-y-5 font-mono text-xs">
                <div>
                  <span className="block font-bold text-white uppercase mb-2">1. STRAP SPECIFICATION</span>
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      onClick={() => setSelectedStrap("cordovan")}
                      className={`min-h-[48px] p-3 text-left border ${
                        selectedStrap === "cordovan" ? "border-[#C89D5C] bg-[#1F1810] text-[#EED2A4]" : "border-[#1E222D] text-[#888E9E]"
                      }`}
                    >
                      Horween Shell Cordovan Black (Included)
                    </button>
                    <button
                      onClick={() => setSelectedStrap("bridle")}
                      className={`min-h-[48px] p-3 text-left border ${
                        selectedStrap === "bridle" ? "border-[#C89D5C] bg-[#1F1810] text-[#EED2A4]" : "border-[#1E222D] text-[#888E9E]"
                      }`}
                    >
                      Natural Vegetable-Tanned Bridle (Included)
                    </button>
                    <button
                      onClick={() => setSelectedStrap("steel")}
                      className={`min-h-[48px] p-3 text-left border ${
                        selectedStrap === "steel" ? "border-[#C89D5C] bg-[#1F1810] text-[#EED2A4]" : "border-[#1E222D] text-[#888E9E]"
                      }`}
                    >
                      316L Bead-Blasted Steel Link (+$190)
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block font-bold text-white uppercase mb-2">2. ALLOCATION PAYMENT OPTION</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setPaymentMode("deposit")}
                      className={`min-h-[48px] p-3 text-left border ${
                        paymentMode === "deposit" ? "border-[#C89D5C] bg-[#1F1810] text-[#EED2A4]" : "border-[#1E222D] text-[#888E9E]"
                      }`}
                    >
                      <span className="block font-bold">Build Deposit</span>
                      <span className="text-[10px]">${selectedWatch.deposit} Now</span>
                    </button>
                    <button
                      onClick={() => setPaymentMode("full")}
                      className={`min-h-[48px] p-3 text-left border ${
                        paymentMode === "full" ? "border-[#C89D5C] bg-[#1F1810] text-[#EED2A4]" : "border-[#1E222D] text-[#888E9E]"
                      }`}
                    >
                      <span className="block font-bold">Full Allocation</span>
                      <span className="text-[10px]">${selectedWatch.price} Total</span>
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block font-bold text-white uppercase mb-2">3. CASEBACK ENGRAVING (16 CHARS)</span>
                  <input
                    type="text"
                    maxLength={16}
                    value={casebackText}
                    onChange={(e) => setCasebackText(e.target.value.toUpperCase())}
                    className="w-full min-h-[48px] border border-[#2A2F3D] bg-[#08090C] px-3 text-white uppercase focus:border-[#C89D5C] focus:outline-none"
                  />
                </div>

                <div className="border-t border-[#1E232F] pt-4 space-y-2">
                  <div className="flex justify-between text-[#888E9E]">
                    <span>INSURED FEDEX PRIORITY:</span>
                    <span className="text-[#10B981] font-bold">FREE ($0.00)</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-white pt-2">
                    <span>DUE TODAY:</span>
                    <span className="text-[#C89D5C]">${totalAmount.toLocaleString()}.00 USD</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    alert(
                      `[STUDIO ALLOCATION QUEUED]\n\nPiece: ${selectedWatch.name}\nStrap: ${selectedStrap}\nCaseback: "${casebackText}"\nAmount: $${totalAmount.toLocaleString()} USD\n\nRouted to Carlos Arroyo (Info@beckwatchco.com).`
                    );
                  }}
                  className="w-full min-h-[48px] rounded-sm bg-[#C89D5C] py-3.5 font-bold uppercase tracking-wider text-black hover:bg-[#D8AE6E]"
                >
                  CONFIRM STUDIO ALLOCATION — ${totalAmount.toLocaleString()}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-[#060709] py-14 border-t border-[#1C202B]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col md:flex-row justify-between gap-8 font-mono text-xs text-[#828898]">
          <div>
            <span className="font-['Cormorant_Garamond'] text-xl font-bold text-white tracking-wider">
              BECK WATCH CO.
            </span>
            <p className="mt-2 max-w-md font-sans text-xs text-[#828898]">
              Independent Texas watchmaking studio by Carlos Arroyo. Sculpted solid-metal dials and
              studio-regulated Swiss mechanical calibers.
            </p>
            <p className="mt-2 text-[#C89D5C]">Info@beckwatchco.com • @beckwatch</p>
          </div>
          <div className="space-y-1.5">
            <div className="text-white font-bold uppercase">PROTOTYPE ENGINEERED BY BILLY BENJAMIN CONSULTING</div>
            <div>
              <a href="mailto:billybenjamin836@gmail.com" className="text-[#C89D5C] hover:underline">
                billybenjamin836@gmail.com
              </a>
            </div>
            <div>
              <a href="https://www.linkedin.com/in/billy-benjamin-b02265315" target="_blank" rel="noreferrer" className="hover:text-white">
                LinkedIn Profile ↗
              </a>{" "}
              •{" "}
              <a href="https://www.instagram.com/billybranddirector88/" target="_blank" rel="noreferrer" className="hover:text-white">
                @billybranddirector88 ↗
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
