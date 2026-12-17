import "./globals.css";
import localFont from "next/font/local";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTheme from "@/components/layout/PageTheme";

import { CartProvider } from "@/components/cart/CartContext";
import AuthSessionProvider from "@/components/auth/SessionProvider";

const castoro = localFont({
  src: "./fonts/Castoro.ttf",
  variable: "--font-castoro",
  weight: "400",
  display: "swap",
});

const jost = localFont({
  src: "./fonts/Jost.ttf",
  variable: "--font-jost",
  weight: "100 900",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${castoro.variable} ${jost.variable}`}>
      <body>
        <AuthSessionProvider>
          <CartProvider>
            <Header />

            <PageTheme>{children}</PageTheme>

            <Footer />
          </CartProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}