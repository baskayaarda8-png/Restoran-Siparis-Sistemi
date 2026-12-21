import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "Afiyetle | Fine Dining, Taze Sushi & Gurme Restoran - Ankara Bağlıca",
  description:
    "Afiyetle, Ankara Bağlıca'da usta şeflerden lüks lezzetler: Taze sushi roll'ları, Wagyu burgerler, zırh kebapları, taş fırın pizzalar ve el yapımı tatlılar. Hızlı VIP teslimat.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="min-h-screen flex flex-col bg-brandBg text-neutral-900 antialiased selection:bg-amber-100 selection:text-amber-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster
          position="top-right"
          richColors
          closeButton
          toastOptions={{
            style: {
              borderRadius: "18px",
              padding: "14px 20px",
              boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.15)",
            },
          }}
        />
      </body>
    </html>
  );
}
