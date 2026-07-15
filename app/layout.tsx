import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IndoreNook — Local services, made simple",
  description: "Find a trusted PG or tiffin service in Indore.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
