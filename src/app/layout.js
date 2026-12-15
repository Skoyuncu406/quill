import "./globals.css";

import PageLoader from "@/components/loader/PageLoader";

export const metadata = {
  title: "QUILL HOME",
  description: "QUILL HOME premium furniture website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
