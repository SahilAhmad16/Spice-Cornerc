import Hero from "../sections/home/Hero";
import WhyChooseUs from "../sections/home/WhyChooseUs";
import PopularDishes from "../sections/home/PopularDishes";
import Experience from "../sections/home/Experience";
import Gallery from "../sections/shared/Gallery";
import Testimonials from "../sections/shared/Testimonials";
import InstagramSection from "../sections/shared/InstagramSection";
import FinalCTA from "../sections/shared/FinalCTA";

export default function Home() {
  return (
    <div>
      <Hero />
      <WhyChooseUs />
      <PopularDishes />
      <Experience />
      <Gallery />
      <Testimonials />
      <InstagramSection />
      <FinalCTA />
    </div>
  );
}
