import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Providers from "@/context/Providers";
import AiAssistant from "@/components/ai/AiAssistant";
import "./globals.css";
import "./additions.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-space-grotesk", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-jetbrains-mono", display: "swap" });

export const metadata = {
  title: {
    default: "ParkNPlug · Find parking and EV charging in Ahmedabad",
    template: "%s · ParkNPlug",
  },
  description:
    "Find parking spaces and EV charging points across Ahmedabad. A free community platform where drivers and space owners talk directly.",
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`no-js ${inter.variable} ${grotesk.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <Providers>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <AiAssistant />
        </Providers>
      </body>
    </html>
  );
}
