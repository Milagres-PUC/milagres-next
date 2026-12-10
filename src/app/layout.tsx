import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayoutWrapper from "@/components/layout/ClientLayoutWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Milagres PU College",
  description: "Better Education for Better World",
  // Written after Next's own viewport tag, so this one (no initial-scale) is the one the phone uses.
  other: { viewport: "width=1280" },
};

// Show the full desktop layout on phones, fitted to the screen width.
export const viewport: Viewport = {
  width: 1280,
  initialScale: undefined,
};

// On a phone the 1280px page is shrunk to fit, so small interface parts (popup close button,
// chat button) are enlarged by this factor to look normal-sized. Laptops and desktops get 1.
const fitScript = `(function(){try{var w=window.screen.width;if(w&&w<1280){document.documentElement.style.setProperty('--uiz',(1280/w).toFixed(3))}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <script dangerouslySetInnerHTML={{ __html: fitScript }} />
        <ClientLayoutWrapper>
          {children}
        </ClientLayoutWrapper>
      </body>
    </html>
  );
}
