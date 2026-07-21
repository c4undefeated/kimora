import { Playfair_Display, Jost } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Piel De Kimora | Skincare That Honors Your Skin",
  description:
    "Piel De Kimora is a clean, botanical skincare line crafted to restore radiance and confidence — cruelty-free, dermatologist-tested, and made for every skin story.",
  keywords: [
    "Piel De Kimora",
    "skincare",
    "clean beauty",
    "botanical skincare",
    "cruelty-free skincare",
  ],
  openGraph: {
    title: "Piel De Kimora | Skincare That Honors Your Skin",
    description:
      "Clean, botanical skincare crafted to restore radiance and confidence.",
    siteName: "Piel De Kimora",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
