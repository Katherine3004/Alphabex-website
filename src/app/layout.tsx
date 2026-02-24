import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/auth";
import { Header } from "@/components/layout";
import { Footer } from "@/components/layout";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Alphabex - Where Little Minds Grow Big!",
  description: "Fun and engaging tutoring sessions for young learners from Gr000 to Gr3. Book 30-minute sessions in English, Maths, and Science.",
  keywords: ["tutoring", "kids learning", "education", "English", "Maths", "Science", "preschool", "primary school"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} font-sans antialiased bg-white`}>
        <AuthProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
