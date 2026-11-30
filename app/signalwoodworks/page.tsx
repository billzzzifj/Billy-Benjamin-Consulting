"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

interface CommissionBuild {
  id: string;
  name: string;
  code: string;
  price: number;
  deposit: number;
  leadTime: string;
  dimensions: string;
  materials: string;
  description: string;
  image: string;
}

const COMMISSIONS: CommissionBuild[] = [
  {
    id: "piedmont-dining-table",
    name: "The Piedmont 8-Foot Walnut & Steel Dining Table",
    code: "SW-01 // DINING",
    price: 3800,
    deposit: 850,
    leadTime: "4–5 Weeks",
    dimensions: '96" L × 40" W × 30" H (1.75" Slab)',
    materials: "Kiln-Dried Black Walnut + 2x2\" Hot-Rolled Steel Tube",
    description:
      "Bookmatched American black walnut top planed flat and reinforced underneath with flush-inlaid steel C-channels. Hand-welded trapezoidal steel base finished in waxed mill-scale.",
    image: "/assets/signalwoodworks/hero-walnut-steel-table.jpg",
  },
  {
    id: "beltline-executive-desk",
    name: "The BeltLine Welded Steel & White Oak Desk",
    code: "SW-02 // STUDIO",
    price: 2250,
    deposit: 600,
    leadTime: "3–4 Weeks",
    dimensions: '72" L × 32" W × 29.5" H (1.50" Top)',
    materials: "Quarter-Sawn White Oak + 1.5\" Square Steel Frame",
    description:
      "Architectural studio desk combining tight-grain white oak with integrated steel cable raceway and precision TIG-welded mitered corners.",
    image: "/assets/signalwoodworks/executive-oak-desk.jpg",
  },
  {
    id: "inman-park-credenza",
    name: "The Inman Park Architectural Credenza",
    code: "SW-03 // CASEWORK",
    price: 2950,
    deposit: 750,
    leadTime: "4–6 Weeks",
    dimensions: '78" L × 19" D × 31" H',
    materials: "Black Walnut + Perforated Raw Steel Sliding Doors",
    description:
      "Low-slung media and dining sideboard featuring continuous waterfall grain wrapping across the top and sides, paired with hot-rolled steel doors on brass track rollers.",
    image: "/assets/signalwoodworks/architectural-credenza.jpg",
  },
  {
    id: "westside-conference-slab",
    name: "The Westside 12-Foot Conference Table",
    code: "SW-04 // COMMERCIAL",
    price: 5400,
    deposit: 1250,
    leadTime: "5–7 Weeks",
    dimensions: '144" L × 48" W × 30" H (2.25" Thick)',
    materials: "Kiln-Dried Ash or Walnut + Twin I-Beam Steel Subframe",
    description:
      "Commercial boardroom centerpiece engineered to span 12 feet with zero center bounce. Pre-routed for concealed power/data grommets and steel under-truss.",
    image: "/assets/signalwoodworks/conference-slab-table.jpg",
  },
  {
    id: "ponce-studio-workbench",
    name: "The Ponce Steel-Frame Maker Workbench",
    code: "SW-05 // WORKSHOP",
    price: 1850,
    deposit: 500,
    leadTime: "2–3 Weeks",
    dimensions: '68" L × 30" W × 34" H (2.00" Maple)',
    materials: "Hard Rock Maple Butcher Top + Heavy Gusseted Steel",
    description:
      "Industrial heavy-duty table built to withstand studio machinery, commercial prep, or garage fabrication without racking.",
    image: "/assets/signalwoodworks/wood-metal-workshop.jpg",
  },
];

export default function SignalWoodworksStorefront() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedBuild, setSelectedBuild] = useState<CommissionBuild>(COMMISSIONS[0]);
  const [species, setSpecies] = useState<"Black Walnut" | "White Oak" | "Kiln-Dried Ash">("Black Walnut");
  const [steelFinish, setSteelFinish] = useState<"Mill-Scale Wax" | "Matte Black Powder" | "Brushed Clear">("Mill-Scale Wax");
  const [paymentMode, setPaymentMode] = useState<"deposit" | "full">("deposit");
  const [makerPlateText, setMakerPlateText] = useState<string>("ATLANTA STUDIO");

  // Simulator 1: 60 FPS Slab Span & Steel Deflection Caliper
  const [spanInches, setSpanInches] = useState<number>(96); // 60" to 144"
  const [thicknessInches, setThicknessInches] = useState<number>(1.75); // 1.25" to 2.50"
  const [loadLbs, setLoadLbs] = useState<number>(350); // 150 to 800 lbs
  const [hasSteelChannel, setHasSteelChannel] = useState<boolean>(true);
  const spanCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Simulator 2: Room Seating & Clearance Caliper
  const [roomWidthFt, setRoomWidthFt] = useState<number>(13);

  // Compute physical beam sag in mm: simplified Euler-Bernoulli scaled for UI telemetry
  const momentOfInertia = Math.pow(thicknessInches, 3);
  const rawSagMm =
    (loadLbs * Math.pow(spanInches / 72, 3.2) * 0.95) / (momentOfInertia * (hasSteelChannel ? 4.4 : 1.0));
  const clampedSagMm = Math.min(rawSagMm, 18.0);
  const isRigidSpec = clampedSagMm <= 1.5;

  // 60 FPS Slab Deflection Canvas
  useEffect(() => {
    const canvas = spanCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let tick = 0;

    const render = () => {
      tick += 0.04;
      const w = canvas.width;
      const h = canvas.height;

      ctx.fillStyle = "#090A0C";
      ctx.fillRect(0, 0, w, h);

      // Architectural Blueprint Grid
      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 24) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const marginX = 64;
      const usableW = w - marginX * 2;
      const spanRatio = (spanInches - 60) / (144 - 60); // 0 to 1
      const drawW = usableW * (0.55 + spanRatio * 0.45);
      const startX = (w - drawW) / 2;
      const endX = startX + drawW;
      const topY = 95;
      const slabH = 14 + (thicknessInches - 1.25) * 14;
      const visualSagPx = clampedSagMm * 3.8; // Exaggerated for clear visual inspection

      // Welded Steel Legs (Left & Right)
      const legW = 14;
      const legBottom = 265;
      ctx.fillStyle = "#3A3F4A";
      ctx.fillRect(startX + 22, topY + slabH, legW, legBottom - (topY + slabH));
      ctx.fillRect(endX - 22 - legW, topY + slabH, legW, legBottom - (topY + slabH));

      // Floor datum line
      ctx.strokeStyle = "rgba(217,119,6,0.45)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(30, legBottom);
      ctx.lineTo(w - 30, legBottom);
      ctx.stroke();

      // Hardwood Slab with Parabolic Bending Curve
      ctx.beginPath();
      ctx.moveTo(startX, topY);
      ctx.quadraticCurveTo(w / 2, topY + visualSagPx, endX, topY);
      ctx.lineTo(endX, topY + slabH);
      ctx.quadraticCurveTo(w / 2, topY + slabH + visualSagPx, startX, topY + slabH);
      ctx.closePath();

      const woodGrad = ctx.createLinearGradient(startX, topY, startX, topY + slabH);
      woodGrad.addColorStop(0, "#8B5A2B");
      woodGrad.addColorStop(0.5, "#6B4423");
      woodGrad.addColorStop(1, "#4A2E16");
      ctx.fillStyle = woodGrad;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#C89D5C";
      ctx.stroke();

      // Steel C-Channel Under-Slab Reinforcement Beam
      if (hasSteelChannel) {
        ctx.beginPath();
        ctx.moveTo(startX + 42, topY + slabH + 1);
        ctx.quadraticCurveTo(w / 2, topY + slabH + 1 + visualSagPx, endX - 42, topY + slabH + 1);
        ctx.lineWidth = 5;
        ctx.strokeStyle = "#9CA3AF";
        ctx.stroke();
      }

      // Dynamic Downward Force Vectors (Load Arrows)
      const numArrows = 5;
      for (let i = 0; i < numArrows; i++) {
        const ax = startX + 60 + ((drawW - 120) * i) / (numArrows - 1);
        const pulse = Math.sin(tick + i * 0.5) * 4;
        const ayEnd = topY - 8 + pulse;
        const ayStart = ayEnd - 28;

        ctx.strokeStyle = isRigidSpec ? "#10B981" : "#EF4444";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ax, ayStart);
        ctx.lineTo(ax, ayEnd);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(ax - 4, ayEnd - 6);
        ctx.lineTo(ax, ayEnd);
        ctx.lineTo(ax + 4, ayEnd - 6);
        ctx.stroke();
      }

      // Dimension Labels
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillStyle = "#D97706";
      ctx.textAlign = "center";
      ctx.fillText(`SPAN: ${spanInches}" (${(spanInches / 12).toFixed(1)} FT) • LOAD: ${loadLbs} LBS`, w / 2, 34);
      ctx.fillStyle = isRigidSpec ? "#10B981" : "#EF4444";
      ctx.fillText(
        `MID-SPAN DEFLECTION: ${clampedSagMm.toFixed(2)} mm (${isRigidSpec ? "RIGID SPEC" : "SAG RISK"})`,
        w / 2,
        legBottom + 24
      );

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [spanInches, thicknessInches, loadLbs, hasSteelChannel, clampedSagMm, isRigidSpec]);

  // Room Clearance Calculation (Table width 40" = 3.33 ft)
  const clearancePerSideIn = Math.round(((roomWidthFt * 12) - 40) / 2);
  const seatsCount = spanInches >= 120 ? 12 : spanInches >= 96 ? 8 : 6;
  const speciesAddon = species === "Black Walnut" ? 350 : 0;
  const totalDue = (paymentMode === "deposit" ? selectedBuild.deposit : selectedBuild.price + speciesAddon);

  return (
    <div className="relative min-h-screen bg-[#111214] text-[#F4F2EE]">
      {/* TOP TELEMETRY BAR */}
      <div className="border-b border-[#23262E] bg-[#0B0C0E] px-4 py-2.5 text-xs font-mono text-[#9499A6]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-[#D97706]">
              <span className="inline-block h-2 w-2 rounded-full bg-[#10B981] animate-pulse"></span>
              ATLANTA FABRICATION SHOP ACTIVE // CHRIS ROGERS
            </span>
            <span className="hidden sm:inline text-[#3A3F4B]">•</span>
            <span className="hidden sm:inline">WOOD + WELDED STEEL</span>
          </div>
          <div className="flex items-center gap-3 text-[11px]">
            <span className="text-[#D97706]">2 BUILD SLOTS OPEN THIS MONTH</span>
            <span className="text-[#3A3F4B]">•</span>
            <span>WHITE-GLOVE ATLANTA DELIVERY</span>
          </div>
        </div>
      </div>

      {/* NAVIGATION HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#22252D] bg-[#111214]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/signalwoodworks" className="group">
            <span className="font-['Syne'] text-xl font-extrabold uppercase tracking-tight text-white group-hover:text-[#D97706] transition-colors">
              SIGNAL WOODWORKS
            </span>
            <span className="block font-mono text-[10px] tracking-widest text-[#828794]">
              ATLANTA • GA // WOODWORKING & METAL FABRICATION
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 font-mono text-xs uppercase tracking-wider text-[#A0A5B3]">
            <a href="#span" className="hover:text-[#D97706] transition-colors">
              Slab Span Caliper (60 FPS)
            </a>
            <a href="#footprint" className="hover:text-[#D97706] transition-colors">
              Room Seating Gauge
            </a>
            <a href="#vault" className="hover:text-[#D97706] transition-colors">
              Commissions
            </a>
          </nav>

          <button
            onClick={() => setIsDrawerOpen(true)}
            className="min-h-[48px] rounded-sm bg-[#D97706] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-[#EA8A1A] active:scale-[0.98] transition-all"
          >
            SPEC COMMISSION (${selectedBuild.deposit} DEPOSIT)
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative border-b border-[#22252D] pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 border border-[#45311B] bg-[#1C150D] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F59E0B] mb-6">
                <span>ARCHITECTURAL HARDWOOD & STEEL</span>
                <span className="text-[#6E4D28]">•</span>
                <span>BUILT IN ATLANTA, GA</span>
              </div>

              <h1 className="font-['Syne'] text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.05]">
                KILN-DRIED HARDWOOD. <br />
                <span className="text-[#D97706]">WELDED HOT-ROLLED STEEL.</span>
              </h1>

              <p className="mt-6 text-base text-[#A8ADB8] sm:text-lg leading-relaxed max-w-2xl">
                Chris Rogers fabricates architectural dining tables, commercial conference slabs, and
                steel-framed desks in Atlanta. Every piece pairs solid American hardwoods reinforced
                with hidden steel C-channels against hand-welded hot-rolled steel bases engineered for
                zero structural sag.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 border-y border-[#22252D] py-5 font-mono text-xs">
                <div>
                  <span className="block text-[10px] text-[#7E8492] uppercase">TIMBER MOISTURE</span>
                  <span className="font-bold text-white">6%–8% Kiln-Dried</span>
                </div>
                <div>
                  <span className="block text-[10px] text-[#7E8492] uppercase">STEEL CHASSIS</span>
                  <span className="font-bold text-[#D97706]">11-Gauge TIG Welded</span>
                </div>
                <div>
                  <span className="block text-[10px] text-[#7E8492] uppercase">SLAB SPAN</span>
                  <span className="font-bold text-white">Up to 12 Feet Rigid</span>
                </div>
                <div>
                  <span className="block text-[10px] text-[#7E8492] uppercase">WARRANTY</span>
                  <span className="font-bold text-[#10B981]">Lifetime Weld & Joint</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setIsDrawerOpen(true)}
                  className="min-h-[48px] rounded-sm bg-[#D97706] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-[#EA8A1A] transition-all"
                >
                  START CUSTOM COMMISSION
                </button>
                <a
                  href="#span"
                  className="min-h-[48px] inline-flex items-center rounded-sm border border-[#2F333D] bg-[#16181D] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#D2D6E0] hover:border-[#D97706] transition-all"
                >
                  TEST SLAB DEFLECTION (60 FPS) ↓
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#262933] bg-[#15171C] p-3">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#0B0C0E]">
                  <Image
                    src="/assets/signalwoodworks/hero-walnut-steel-table.jpg"
                    alt="Signal Woodworks Walnut and Welded Steel Dining Table"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent"></div>
                  <div className="absolute top-4 left-4 border border-[#D97706]/60 bg-black/85 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F59E0B]">
                    SW-01 // THE PIEDMONT 8-FT WALNUT
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 border border-[#2B2F3A] bg-black/90 p-3.5 font-mono text-xs">
                    <div className="flex justify-between font-bold text-white">
                      <span>96&quot; BLACK WALNUT & STEEL</span>
                      <span className="text-[#D97706]">$3,800 USD</span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#9096A6]">
                      Hidden steel C-channel reinforcement • Seats 8 comfortably
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SIMULATOR 01 // 60 FPS SLAB SPAN & STEEL DEFLECTION CALIPER */}
      <section id="span" className="border-b border-[#22252D] bg-[#0D0E10] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D97706]">
              [ENGINE 01 // 60 FPS STRUCTURAL BEAM MECHANICS]
            </span>
            <h2 className="mt-2 font-['Syne'] text-3xl font-extrabold uppercase text-white sm:text-4xl">
              SLAB SPAN & WELDED STEEL DEFLECTION CALIPER
            </h2>
            <p className="mt-3 text-base text-[#9EA3B0]">
              Long hardwood tables sag over time without structural steel reinforcement. Dial in your
              exact span length, slab thickness, and center load to see how Signal Woodworks&apos; flush-inlaid
              steel C-channels eliminate mid-span deflection.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 border border-[#252832] bg-[#090A0C] p-4">
              <div className="relative aspect-[16/10] w-full">
                <canvas ref={spanCanvasRef} width={640} height={320} className="w-full h-full block" />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5 font-mono text-xs">
              <div className="border border-[#252832] bg-[#14161B] p-5">
                <div className="flex justify-between">
                  <span className="font-bold text-white uppercase">1. TABLE SPAN LENGTH</span>
                  <span className="text-[#D97706] font-bold">{spanInches}&quot; ({(spanInches / 12).toFixed(1)} ft)</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="144"
                  step="12"
                  value={spanInches}
                  onChange={(e) => setSpanInches(Number(e.target.value))}
                  className="mt-3 w-full accent-[#D97706] cursor-pointer"
                />
              </div>

              <div className="border border-[#252832] bg-[#14161B] p-5">
                <div className="flex justify-between">
                  <span className="font-bold text-white uppercase">2. HARDWOOD THICKNESS</span>
                  <span className="text-[#D97706] font-bold">{thicknessInches.toFixed(2)}&quot;</span>
                </div>
                <input
                  type="range"
                  min="1.25"
                  max="2.50"
                  step="0.25"
                  value={thicknessInches}
                  onChange={(e) => setThicknessInches(Number(e.target.value))}
                  className="mt-3 w-full accent-[#D97706] cursor-pointer"
                />
              </div>

              <div className="border border-[#252832] bg-[#14161B] p-5">
                <div className="flex justify-between">
                  <span className="font-bold text-white uppercase">3. APPLIED CENTER LOAD</span>
                  <span className="text-[#D97706] font-bold">{loadLbs} lbs</span>
                </div>
                <input
                  type="range"
                  min="150"
                  max="800"
                  step="50"
                  value={loadLbs}
                  onChange={(e) => setLoadLbs(Number(e.target.value))}
                  className="mt-3 w-full accent-[#D97706] cursor-pointer"
                />
              </div>

              <button
                onClick={() => setHasSteelChannel(!hasSteelChannel)}
                className={`w-full min-h-[48px] py-3.5 font-bold uppercase tracking-wider border transition-all ${
                  hasSteelChannel
                    ? "border-[#10B981] bg-[#0F241D] text-[#A7F3D0]"
                    : "border-[#EF4444] bg-[#261212] text-[#FCA5A5]"
                }`}
              >
                {hasSteelChannel ? "✓ STEEL C-CHANNEL REINFORCEMENT: ACTIVE" : "✕ UNREINFORCED WOOD ONLY (CLICK TO ADD STEEL)"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SIMULATOR 02 // ROOM SEATING & CLEARANCE CALIPER */}
      <section id="footprint" className="border-b border-[#22252D] bg-[#111214] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="border border-[#252832] bg-[#15171C] p-6 lg:p-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center font-mono text-xs">
            <div className="lg:col-span-6 space-y-3">
              <span className="text-[#D97706] font-bold uppercase">[ENGINE 02 // ARCHITECTURAL CLEARANCE]</span>
              <h3 className="font-['Syne'] text-2xl font-extrabold uppercase text-white">
                DINING & CONFERENCE ROOM FIT CALCULATOR
              </h3>
              <p className="font-sans text-sm text-[#9EA3B0]">
                Verify chair pull-out space before ordering. Standard dining ergonomics require at least
                36&quot; of perimeter clearance between the table edge and surrounding walls.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="flex justify-between">
                <span className="text-white font-bold">ROOM WIDTH</span>
                <span className="text-[#D97706] font-bold">{roomWidthFt} FT ({roomWidthFt * 12}&quot;)</span>
              </div>
              <input
                type="range"
                min="9"
                max="20"
                value={roomWidthFt}
                onChange={(e) => setRoomWidthFt(Number(e.target.value))}
                className="w-full accent-[#D97706] cursor-pointer"
              />
              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#22252D]">
                <div>
                  <span className="block text-[10px] text-[#7E8492]">CHAIR PULL-OUT PER SIDE</span>
                  <span className={`font-bold ${clearancePerSideIn >= 36 ? "text-[#10B981]" : "text-[#F59E0B]"}`}>
                    {clearancePerSideIn}&quot; ({clearancePerSideIn >= 36 ? "COMFORTABLE WALKWAY" : "TIGHT PASSAGE"})
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] text-[#7E8492]">SEATING AT {spanInches}&quot; SPAN</span>
                  <span className="font-bold text-white">{seatsCount} Guests</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMMISSIONS VAULT */}
      <section id="vault" className="border-b border-[#22252D] bg-[#0D0E10] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#22252D] pb-6">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D97706]">
                [ATLANTA STUDIO BUILDS]
              </span>
              <h2 className="mt-2 font-['Syne'] text-3xl font-extrabold uppercase text-white sm:text-4xl">
                ARCHITECTURAL COMMISSIONS
              </h2>
            </div>
            <span className="font-mono text-xs text-[#888E9E]">BUILT TO SPEC BY CHRIS ROGERS</span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {COMMISSIONS.map((item) => (
              <div
                key={item.id}
                className="group border border-[#242731] bg-[#121418] hover:border-[#D97706] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#090A0C]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-black/85 border border-[#D97706]/60 px-2.5 py-1 font-mono text-[10px] text-[#F59E0B]">
                      {item.code}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-['Syne'] text-lg font-bold uppercase text-white">{item.name}</h3>
                    <p className="mt-2 text-xs text-[#9499A6] leading-relaxed">{item.description}</p>
                    <div className="mt-4 pt-3 border-t border-[#1E212B] font-mono text-[11px] text-[#A4AAB8] space-y-1">
                      <div>{item.dimensions}</div>
                      <div className="text-[#D97706]">{item.materials}</div>
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    onClick={() => {
                      setSelectedBuild(item);
                      setIsDrawerOpen(true);
                    }}
                    className="w-full min-h-[48px] rounded-sm border border-[#D97706] bg-[#D97706]/10 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#F59E0B] hover:bg-[#D97706] hover:text-black transition-all"
                  >
                    SPEC & RESERVE — ${item.price.toLocaleString()}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLIDE-OUT COMMISSION DRAWER */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsDrawerOpen(false)} />
          <div className="fixed inset-y-0 right-0 flex max-w-full pl-8">
            <div className="w-screen max-w-md bg-[#121418] border-l border-[#252935] p-6 overflow-y-auto shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#22252E] pb-4">
                <div>
                  <span className="font-mono text-[10px] text-[#D97706] uppercase">ATLANTA BUILD QUEUE</span>
                  <h3 className="font-['Syne'] text-lg font-extrabold uppercase text-white">
                    {selectedBuild.name}
                  </h3>
                </div>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="min-h-[48px] min-w-[48px] flex items-center justify-center text-[#8B91A0] hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="mt-6 space-y-5 font-mono text-xs">
                <div>
                  <span className="block font-bold text-white uppercase mb-2">1. HARDWOOD SPECIES</span>
                  <div className="grid grid-cols-1 gap-2">
                    {(["Black Walnut", "White Oak", "Kiln-Dried Ash"] as const).map((sp) => (
                      <button
                        key={sp}
                        onClick={() => setSpecies(sp)}
                        className={`min-h-[48px] p-3 text-left border ${
                          species === sp ? "border-[#D97706] bg-[#21180E] text-[#FCD34D]" : "border-[#22252E] text-[#888E9E]"
                        }`}
                      >
                        {sp} {sp === "Black Walnut" ? "(+$350)" : "(Included)"}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block font-bold text-white uppercase mb-2">2. STEEL BASE FINISH</span>
                  <div className="grid grid-cols-1 gap-2">
                    {(["Mill-Scale Wax", "Matte Black Powder", "Brushed Clear"] as const).map((fin) => (
                      <button
                        key={fin}
                        onClick={() => setSteelFinish(fin)}
                        className={`min-h-[48px] p-3 text-left border ${
                          steelFinish === fin ? "border-[#D97706] bg-[#21180E] text-[#FCD34D]" : "border-[#22252E] text-[#888E9E]"
                        }`}
                      >
                        {fin}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block font-bold text-white uppercase mb-2">3. PAYMENT STRUCTURE</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setPaymentMode("deposit")}
                      className={`min-h-[48px] p-3 text-left border ${
                        paymentMode === "deposit" ? "border-[#D97706] bg-[#21180E] text-[#FCD34D]" : "border-[#22252E] text-[#888E9E]"
                      }`}
                    >
                      <span className="block font-bold">Build Deposit</span>
                      <span className="text-[10px]">${selectedBuild.deposit} Now</span>
                    </button>
                    <button
                      onClick={() => setPaymentMode("full")}
                      className={`min-h-[48px] p-3 text-left border ${
                        paymentMode === "full" ? "border-[#D97706] bg-[#21180E] text-[#FCD34D]" : "border-[#22252E] text-[#888E9E]"
                      }`}
                    >
                      <span className="block font-bold">Full Payment</span>
                      <span className="text-[10px]">${(selectedBuild.price + speciesAddon).toLocaleString()}</span>
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block font-bold text-white uppercase mb-2">4. STAMPED STEEL MAKER PLATE</span>
                  <input
                    type="text"
                    maxLength={16}
                    value={makerPlateText}
                    onChange={(e) => setMakerPlateText(e.target.value.toUpperCase())}
                    className="w-full min-h-[48px] border border-[#2A2F3D] bg-[#090A0C] px-3 text-white uppercase focus:border-[#D97706] focus:outline-none"
                  />
                </div>

                <div className="border-t border-[#22252E] pt-4 flex justify-between text-sm font-bold text-white">
                  <span>DUE TODAY:</span>
                  <span className="text-[#D97706]">${totalDue.toLocaleString()}.00 USD</span>
                </div>

                <button
                  onClick={() => {
                    alert(
                      `[COMMISSION QUEUED]\n\nBuild: ${selectedBuild.name}\nSpecies: ${species}\nSteel: ${steelFinish}\nPlate: "${makerPlateText}"\nDue: $${totalDue.toLocaleString()} USD\n\nRouted to Chris Rogers (rog3167@gmail.com).`
                    );
                  }}
                  className="w-full min-h-[48px] rounded-sm bg-[#D97706] py-3.5 font-bold uppercase tracking-wider text-black hover:bg-[#EA8A1A]"
                >
                  LOCK STUDIO BUILD SLOT — ${totalDue.toLocaleString()}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-[#08090B] py-14 border-t border-[#20232C]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col md:flex-row justify-between gap-8 font-mono text-xs text-[#828898]">
          <div>
            <span className="font-['Syne'] text-lg font-extrabold text-white uppercase">SIGNAL WOODWORKS</span>
            <p className="mt-2 max-w-md font-sans text-xs text-[#828898]">
              Custom woodworking and welded steel fabrication by Chris Rogers in Atlanta, Georgia.
            </p>
            <p className="mt-2 text-[#D97706]">rog3167@gmail.com • @signal_woodworks</p>
          </div>
          <div className="space-y-1.5">
            <div className="text-white font-bold uppercase">PROTOTYPE ENGINEERED BY BILLY BENJAMIN CONSULTING</div>
            <div>
              <a href="mailto:billybenjamin836@gmail.com" className="text-[#D97706] hover:underline">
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
