import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Providers from "@/context/Providers";
import AiAssistant from "@/components/ai/AiAssistant";
import "./globals.css";
import "./additions.css";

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
    <html lang="en" className="no-js" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
      </head>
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
