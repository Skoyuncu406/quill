import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin", "latin-ext"],
  variable: "--font-bodoni",
  weight: "variable",
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  weight: "variable",
  display: "swap",
});

export const metadata = {
  title: {
    default: "QUILL HOME | Zamansız Mobilya Tasarımları",
    template: "%s | QUILL HOME",
  },

  description:
    "QUILL HOME, zamansız tasarım anlayışı, seçkin malzemeler ve özgün mobilya koleksiyonlarıyla yaşam alanlarına değer katar.",

  applicationName: "QUILL HOME",

  keywords: [
    "Quill Home",
    "İnegöl Mobilya",
    "Bursa Mobilya",
    "Premium Mobilya",
    "Modern Mobilya",
    "Lüks Mobilya",
    "Mobilya Koleksiyonları",
    "Mobilya Üreticisi",
  ],

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={`${bodoni.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
