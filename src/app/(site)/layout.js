import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Shared chrome for every marketing page. Pages never import Navbar/Footer.
export default function SiteLayout({ children }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-neon focus:px-4 focus:py-2 focus:font-bold focus:text-bg"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
