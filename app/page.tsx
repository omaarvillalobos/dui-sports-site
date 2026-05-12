import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Catalog } from "@/components/sections/Catalog";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Shipping } from "@/components/sections/Shipping";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Catalog />
        <HowItWorks />
        <Shipping />
        <FAQ />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
