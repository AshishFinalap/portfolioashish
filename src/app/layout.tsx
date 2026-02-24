import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/Provider";
import MovingBackground from "@/components/MovingBackground";
import { personalData } from "@/lib/data";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: `${personalData.name} | Portfolio`,
  description: personalData.summary,
  keywords: ["Software Engineer", "Portfolio", "VIT Chennai", "Full Stack Developer", "Competitive Programming"],
  authors: [{ name: personalData.name }],
  openGraph: {
    title: `${personalData.name} | Portfolio`,
    description: personalData.summary,
    url: "https://ashishtiwary.vercel.app", // Placeholder
    siteName: `${personalData.name} Portfolio`,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <MovingBackground />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
