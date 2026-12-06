import type { Metadata } from "next";
import "@fontsource-variable/albert-sans/index.css";
import "@fontsource-variable/gabarito/index.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "House of Gaming: chairs, mice, keyboards and headsets",
  description:
    "Gaming chairs, mice, keyboards and headsets from the brands players use. Free EU shipping over 150 €.",
  icons: { icon: "/assets/logo-house.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
