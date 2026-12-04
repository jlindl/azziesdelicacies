import type { Metadata, Viewport } from "next";
import "./globals.css";
import FeedbackGate from "@/components/FeedbackGate";

export const metadata: Metadata = {
  title: "Azzie's Delicacies | Halal chicken sandwiches and catering in Milton Keynes",
  description:
    "Homemade halal chicken sandwiches, bagels and paninis in Milton Keynes. Order online or build your event catering tray.",
  robots: { index: false, follow: false },
  icons: { icon: "/img/logo-square.png" },
};

export const viewport: Viewport = { themeColor: "#FF8A00" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <meta name="robots" content="noindex, nofollow" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400..700&family=Kaushan+Script&family=Manrope:wght@400..800&display=swap" />
      </head>
      <body>
        {children}
        <FeedbackGate />
      </body>
    </html>
  );
}
