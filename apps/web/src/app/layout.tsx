import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import dynamic from "next/dynamic";

const CartDrawer = dynamic(
  () => import("@/components/cart-drawer").then((mod) => mod.CartDrawer),
  { ssr: false }
);

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"]
});

const display = Inter({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["300", "400", "500", "600"]
});

export const metadata: Metadata = {
  title: "AIRO Essentials | Healthcare, Embedded in Everyday Life",
  description: "AIRO Essentials combines nutrition, pharmacy, diagnostics, clinics, and digital health into one seamless ecosystem. Shop fresh groceries, organic produce, and wellness products.",
  keywords: ["healthcare", "wellness", "grocery", "pharmacy", "nutrition", "diagnostics", "organic", "fresh produce", "integrated health", "premium healthcare"],
  openGraph: {
    title: "AIRO Essentials | Healthcare, Embedded in Everyday Life",
    description: "The Apple Store of modern healthcare and wellness.",
    type: "website",
  },
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="bg-alabaster text-charcoal antialiased">
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}