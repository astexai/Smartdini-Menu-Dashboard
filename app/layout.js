// app/layout.js
import { Inter, Roboto_Mono } from "next/font/google";
import "./globals.css";
import 'remixicon/fonts/remixicon.css'
import { CartProvider } from './CartContext';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "SmartDini - Digital Menu",
  description: "Scan. Order. Enjoy. Where Menus Go Digital.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${robotoMono.variable} antialiased`}
      >
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}