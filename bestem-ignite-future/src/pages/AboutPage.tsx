import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
// import TeamSection from "@/components/TeamSection";
import Achievements from "@/components/Achievements";
import Methodology from "@/components/Methodology";

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-16">
        {/* <TeamSection /> */}
        <Methodology />
        <Achievements />
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;