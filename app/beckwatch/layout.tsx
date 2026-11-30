import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Beck Watch Co. | Hand-Carved Sculpted Metal Dial Mechanical Watches | Texas",
  description:
    "Independent Swiss mechanical timepieces with multi-stage hand-carved metal dials by watchmaker Carlos Arroyo in Texas. Featuring the 60 FPS Carved Dial Loupe & Sellita SW200-1 Studio Regulation Caliper.",
};

export default function BeckWatchLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
      />
      <div
        className="min-h-screen bg-[#0B0C0E] text-[#F2EFE9] antialiased selection:bg-[#C89D5C] selection:text-black"
        style={{
          "--font-beck-serif": '"Cormorant Garamond", Georgia, serif',
          "--font-beck-sans": '"Plus Jakarta Sans", sans-serif',
          "--font-beck-mono": '"JetBrains Mono", monospace',
          fontFamily: "var(--font-beck-sans)",
        } as React.CSSProperties}
      >
        {children}
      </div>
    </>
  );
}
