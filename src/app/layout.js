import { Suspense } from "react";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ChatWidget from "@/components/ChatWidget";
import FloatingWidgets from "@/components/FloatingWidgets";
import ParticleCanvas from "@/components/ParticleCanvas";
import SnowCanvas from "@/components/SnowCanvas";
import { ThemeProvider } from "@/components/ThemeProvider";
import { serverGet } from "@/lib/api";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata = {
  title: "Vishnu Sayanth",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  description:
    "Full Stack Developer specializing in scalable backend architectures, high-performance cloud infrastructure, and reactive UIs.",
};

const isProd = process.env.NODE_ENV === "production";

async function MaintenanceGate({ children }) {
  // Always bypass Next.js cache so remote disable toggles take effect immediately.
  const statusRes = await serverGet("/is_disabled");
  const disabled = statusRes?.data === true;

  if (disabled) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-[#0f1629] text-[#f1f5ff]">
        <div className="text-center px-8 py-10 max-w-[420px] w-full rounded-[20px] border border-[rgba(148,180,255,0.18)] bg-[#17213b] shadow-[0_24px_60px_-16px_rgba(5,10,26,0.7)]">
          <h1 className="m-0 mb-3 text-[1.75rem] font-bold tracking-[-0.02em]">
            Maintenance Mode
          </h1>
          <p className="m-0 text-[#b7c4e0] leading-[1.6]">
            This site is currently disabled. Please check back later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <ThemeProvider>
      <ParticleCanvas />
      <div className="relative z-10">
        <Navbar />
        {children}
      </div>
      <ChatWidget />
      <FloatingWidgets />
      <SnowCanvas />
    </ThemeProvider>
  );
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`dark snow-mode ${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {isProd && (
          <script
            defer
            src="https://umami.elvesonthecloud.com/script.js"
            data-website-id="fd7baf45-2f4a-4d54-8f71-2ca4b856008e"
          />
        )}
      </head>
      <body className="bg-canvas text-ink antialiased selection:bg-accent selection:text-white">
        <Suspense fallback={<div className="min-h-screen bg-canvas" aria-busy="true" />}>
          <MaintenanceGate>{children}</MaintenanceGate>
        </Suspense>
      </body>
    </html>
  );
}
