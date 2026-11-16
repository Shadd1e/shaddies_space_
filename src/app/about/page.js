import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About | Shaddies.Space",
};

// Temporary page. The previous About content (fictional team and unverified
// stats) was removed in Phase 2. The real page is rebuilt in Phase 5 (plan §7.7).
export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="page-shell px-5 sm:px-6 py-16">
        <article className="max-w-3xl mx-auto">
          <p className="eyebrow mb-4">About</p>
          <h1 className="text-4xl font-semibold mb-5 text-[var(--text)]">
            I build systems for businesses, and run a few of my own.
          </h1>
          <p className="leading-relaxed text-[var(--muted)]">
            The full About page is on its way.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
