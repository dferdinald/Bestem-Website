import Navigation from "@/components/Navigation";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import Programs from "@/components/Programs";
import Services from "@/components/Services";
import Schools from "@/components/Schools";
import CallToAction from "@/components/CallToAction";

const ProgramsPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <PageHero title="What we offer" text="School programmes, Saturday classes and teacher training." image="/WhatsApp Image 2025-10-08 at 21.34.43 (1).jpeg" />
        <section className="py-20 bg-primary">
          <div className="container mx-auto px-6">
            <Services />
          </div>
        </section>
        <Programs />
        <Schools />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default ProgramsPage;
