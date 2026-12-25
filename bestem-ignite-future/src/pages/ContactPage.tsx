import Navigation from "@/components/Navigation";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import ContactForm from "@/components/ContactForm";

const ContactPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <PageHero title="Talk to us" text="Partner your school, enrol a child or train your teachers." image="/WhatsApp Image 2025-10-08 at 21.30.08.jpeg" />
        <Contact />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
