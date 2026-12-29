import Navigation from "@/components/Navigation";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import Methodology from "@/components/Methodology";

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <PageHero title="About BeSTEM" text="Hands-on STEM learning where children build, test and share what they make." image="/pictures/about header.jpg" />
        <Methodology />
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
