import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <div id="gallery">
        <Gallery />
      </div>
      <Menu />
      <div id="reviews">
        <Reviews />
      </div>
      <Footer />
    </div>
  );
};

export default Index;
