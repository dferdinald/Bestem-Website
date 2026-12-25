import Navigation from "@/components/Navigation";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import Methodology from "@/components/Methodology";

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <PageHero title="About BeSTEM" text="Hands-on STEM learning where children build, test and share what they make." image="/WhatsApp Image 2025-10-08 at 21.30.07.jpeg" />
        <Methodology />
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
