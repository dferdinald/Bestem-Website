import { useState } from "react";
import { Button } from "@/components/ui/button";
import RegistrationModal from "./RegistrationModal";

const CallToAction = () => {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="on-dark text-center band-blue p-8 md:p-12 rounded-2xl text-white">
          <h2 className="text-2xl font-bold mb-4">Bring STEM to your school or your child</h2>
          <p className="text-lg mb-6 opacity-90">
            Every programme is project-driven, ensuring learners leave not just with knowledge — but with real skills and confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="hero" 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90"
              onClick={() => setIsRegistrationOpen(true)}
            >
              Enrol Now
            </Button>
          </div>
        </div>
        
        <RegistrationModal open={isRegistrationOpen} onOpenChange={setIsRegistrationOpen} />
      </div>
    </section>
  );
};

export default CallToAction;

