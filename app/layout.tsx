import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { EffectProvider } from "@/components/effect-provider";

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-lato",
});

export const metadata: Metadata = {
  title: "Aditya | Full Stack Developer",
  description: "Portfolio of Aditya - Full Stack Developer & AI Enthusiast",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${lato.variable} h-full antialiased`}>
      <body className={`${lato.className} min-h-full flex flex-col bg-slate-950 text-slate-100`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <EffectProvider>
            {children}
          </EffectProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}