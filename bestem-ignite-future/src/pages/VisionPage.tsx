import Navigation from "@/components/Navigation";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import Vision from "@/components/Vision";
import CoreValues from "@/components/CoreValues";

const VisionPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <PageHero title="Where we are going" text="The vision, mission and values behind every BeSTEM class." image="/WhatsApp Image 2025-10-08 at 21.34.42.jpeg" />
        <Vision />
        <CoreValues />
      </main>
      <Footer />
    </div>
  );
};

export default VisionPage;
