import type { Metadata } from "next";
import { Bebas_Neue, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-netflix-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yashdesai.online"),
  title: "Yash Desai | Growth Manager & Builder",
  description:
    "Portfolio of Yash Desai (IIFT MBA): scaling 150 D2C brands and Rs. 45L monthly ad spend at ShopDeck, plus dashboards, P&L tools, and automation builds.",
  openGraph: {
    title: "Yash Desai | Growth Manager & Builder",
    description:
      "D2C growth, P&L ownership, internal dashboards, and automation builds.",
    type: "website",
    images: ["/images/hero-backdrop.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yash Desai | Growth Manager & Builder",
    description:
      "D2C growth, P&L ownership, internal dashboards, and automation builds.",
    images: ["/images/hero-backdrop.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${bebasNeue.variable} dark`}
    >
      <body className="min-h-screen bg-[#141414] font-sans text-white antialiased selection:bg-[#E50914] selection:text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
