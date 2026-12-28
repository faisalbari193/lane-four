import type { Metadata } from "next";
import "@fontsource-variable/gabarito";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lane Four: swimming lessons for adults",
  description: "Small evening and weekend swimming classes for adults. A personal demo project.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
