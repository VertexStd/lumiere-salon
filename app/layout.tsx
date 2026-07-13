import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import WhatsAppButton from "@/components/WhatsAppButton";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lumière & Co. — Luxury Beauty Salon, Rome",
  description:
    "Lumière & Co. is a luxury women's beauty salon in Rome offering precision hair styling, colour artistry, bridal beauty, skincare, nails and spa treatments in an atmosphere of quiet elegance.",
  keywords: [
    "luxury beauty salon",
    "women's hair salon",
    "hair color specialists",
    "bridal makeup",
    "facial treatments",
    "luxury spa",
    "nail studio",
    "hair extensions",
    "beauty salon Rome",
  ],
  openGraph: {
    title: "Lumière & Co. — Luxury Beauty Salon, Rome",
    description: "Luxury Beauty. Timeless Confidence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${inter.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
