import Navigation from "@/components/Navigation";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import VideoShowcase from "@/components/VideoShowcase";

const GalleryPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-16">
        <Gallery />
        <VideoShowcase />
      </main>
      <Footer />
    </div>
  );
};

export default GalleryPage;