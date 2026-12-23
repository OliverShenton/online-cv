import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-technical",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Oliver Shenton | Web Developer & Software Tester",
    template: "%s | Oliver Shenton",
  },
  description:
    "Explore my portfolio of web development and software testing projects, technical skills and professional experience in systems validation and quality assurance.",
  keywords: [
    "Web Developer",
    "Frontend Developer",
    "Software Tester",
    "QA Tester",
    "QA Analyst",
    "Next.js",
    "React",
    "TypeScript",
    "Playwright",
    "Software Testing",
    "Test Automation",
    "Technical Portfolio",
  ],
  authors: [{ name: "Oliver Shenton" }],
  creator: "Oliver Shenton",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-body cursor-default">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
