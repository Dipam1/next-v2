import type { Metadata } from "next";
import { Roboto_Slab } from "next/font/google";
import "./globals.css";
import LightRays from "@/components/LightRays";
import Navbar from "@/components/Navbar";
import PostHogPageview from "@/app/posthog-pageview";
import Providers from "@/app/providers";

const RobotoSlab = Roboto_Slab({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "wowowow",
  description: "wowoowowowo woowowowo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${RobotoSlab.variable} antialiased`}>
        <Providers>
          <PostHogPageview />
          <Navbar />
          <div className="absolute inset-0 top-0 z-[-1] min-h-screen">
            <LightRays
              raysOrigin="top-center"
              raysColor="#aaafff"
              raysSpeed={1}
              lightSpread={0.5}
              rayLength={1.4}
              followMouse={true}
              mouseInfluence={0.03}
              noiseAmount={0}
              distortion={0}
              pulsating={false}
              fadeDistance={1}
              saturation={1}
            />
          </div>
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
