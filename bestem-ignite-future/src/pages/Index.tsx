import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Programs from "@/components/Programs";
import Schools from "@/components/Schools";
import CodeQuest from "@/components/CodeQuest";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Navigation />
    <main>
      <Hero />
      <Schools />
      <Programs />
      <CodeQuest />
      <CallToAction />
    </main>
    <Footer />
  </div>
);

export default Index;
