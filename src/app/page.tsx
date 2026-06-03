import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Heritage } from "@/components/Heritage";
import { Gallery } from "@/components/Gallery";
import { MenuSection } from "@/components/MenuSection";
import { Locations } from "@/components/Locations";
import { OrderSection } from "@/components/OrderSection";
import { Franchise } from "@/components/Franchise";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Heritage />
        <Gallery />
        <MenuSection />
        <Locations />
        <OrderSection />
        <Franchise />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
