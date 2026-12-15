import Navbar from "@/components/layout/Navbar";
import PageLoader from "@/components/loader/PageLoader";

export default function WebsiteLayout({ children }) {
  return (
    <>
      {/* PREMIUM PAGE LOADER */}

      <PageLoader />

      {/* NAVBAR */}

      <Navbar />

      {/* PAGE CONTENT */}

      <main className="min-h-dvh w-full">{children}</main>
    </>
  );
}
