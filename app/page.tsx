import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Statement } from "@/components/statement";
import { Features } from "@/components/features";
import { ProductDeepDive } from "@/components/product-deep-dive";
import { StatsStrip } from "@/components/stats-strip";
import { FinalCta } from "@/components/final-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Statement />
        <Features />
        <ProductDeepDive />
        <StatsStrip />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
