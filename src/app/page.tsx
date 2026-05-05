import Nav from "@/components/Nav";
import HeroSection from "@/components/HeroSection";
import ShiftSection from "@/components/ShiftSection";
import ProductSuite from "@/components/ProductSuite";
import MercedesSection from "@/components/MercedesSection";
import ProgrammesSection from "@/components/ProgrammesSection";
import UseCasesSection from "@/components/UseCasesSection";
import ClosingSection from "@/components/ClosingSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#243783] text-[#f0ece4]">
      <Nav />
      <HeroSection />
      <ShiftSection />
      <ProductSuite />
      <MercedesSection />
      <ProgrammesSection />
      <UseCasesSection />
      <ClosingSection />
    </main>
  );
}
