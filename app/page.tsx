import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import ServiceCategories from "@/components/ServiceCategories";
import FeaturedServices from "@/components/FeaturedServices";
import Gallery from "@/components/Gallery";
import Process from "@/components/Process";
import Transformations from "@/components/Transformations";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Packages from "@/components/Packages";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <ServiceCategories />
        <FeaturedServices />
        <Gallery />
        <Process />
        <Transformations />
        <Team />
        <Testimonials />
        <Packages />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
