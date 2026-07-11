import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AuralCompass AI",
  description:
    "Safe personal sound experiments for relaxation and therapy readiness.",
  applicationName: "AuralCompass AI",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "AuralCompass",
  },
};

export const viewport: Viewport = {
  themeColor: "#071b24",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
