import Navigation from "@/components/Navigation";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import VideoShowcase from "@/components/VideoShowcase";

const GalleryPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <PageHero title="BeSTEM in pictures" text="Moments from our classes, workshops and showcases." image="/pictures/gallery header.jpg" />
        <Gallery />
        <VideoShowcase />
      </main>
      <Footer />
    </div>
  );
};

export default GalleryPage;
