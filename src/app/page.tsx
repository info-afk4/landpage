import Navbar from "@/components/landing/Navbar";
import EnhancedHero from "@/components/landing/EnhancedHero";
import Footer from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <Navbar />
      <main>
        <EnhancedHero />
      </main>
      <Footer />
    </div>
  );
}
