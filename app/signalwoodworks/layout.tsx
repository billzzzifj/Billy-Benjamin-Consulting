import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Signal Woodworks | Custom Hardwood & Welded Steel Furniture | Atlanta, GA",
  description:
    "Architectural hardwood dining tables, conference slabs, and welded steel fabrication by Chris Rogers in Atlanta, Georgia. Featuring the 60 FPS Slab Span Deflection Caliper & Room Seating Engine.",
};

export default function SignalWoodworksLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
      />
      <div
        className="min-h-screen bg-[#111214] text-[#F4F2EE] antialiased selection:bg-[#D97706] selection:text-black"
        style={{
          "--font-signal-display": '"Syne", sans-serif',
          "--font-signal-sans": '"Plus Jakarta Sans", sans-serif',
          "--font-signal-mono": '"JetBrains Mono", monospace',
          fontFamily: "var(--font-signal-sans)",
        } as React.CSSProperties}
      >
        {children}
      </div>
    </>
  );
}
