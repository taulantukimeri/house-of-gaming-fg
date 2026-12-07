import type { Metadata } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "House of Gaming: chairs, mice, keyboards and headsets",
  description:
    "Gaming chairs, mice, keyboards and headsets from the brands players use. Free EU shipping over 150 €.",
  icons: { icon: "/assets/mark.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-intro is set on <html> before React loads (see components/intro.tsx)
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
