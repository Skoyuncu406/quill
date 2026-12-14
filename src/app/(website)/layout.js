import Navbar from "@/components/layout/Navbar";

export default function WebsiteLayout({ children }) {
  return (
    <>
      <Navbar />

      <main className="min-h-dvh w-full">{children}</main>
    </>
  );
}
