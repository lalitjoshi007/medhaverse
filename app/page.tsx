import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Capabilities from "@/components/Capabilities";
import FeaturedProduct from "@/components/FeaturedProduct";
import Products from "@/components/Products";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <FeaturedProduct />
        <Capabilities />
        <Products />
        <CTA />
        <Footer />
      </main>
    </>
  );
}
