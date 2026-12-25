import { Link } from "react-router-dom";
import Services from "./Services";

const heroImage = "/WhatsApp Image 2025-10-08 at 21.34.42.jpeg";

const Hero = () => (
  <header
    className="on-dark bg-cover bg-center px-4 pt-32 pb-12 md:pt-40 md:pb-16"
    style={{ backgroundImage: `linear-gradient(180deg, rgb(0 18 50 / .8), rgb(0 45 110 / .66)), url("${heroImage}")` }}
  >
    <div className="container mx-auto text-center text-white">
      <h1 className="max-w-4xl mx-auto text-3xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
        Igniting Curiosity, Innovation & Leadership Through <span className="text-accent">STEM</span>
      </h1>
      <p className="max-w-2xl mx-auto text-base md:text-xl leading-relaxed mb-8">
        Robotics and coding for partner schools, Saturday classes for children and training for teachers.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12 md:mb-16">
        <Link to="/contact#get-in-touch" className="rounded-xl bg-accent text-accent-foreground font-bold px-7 py-3.5">Partner your school</Link>
        <Link to="/programs" className="glass rounded-xl font-bold px-7 py-3.5">Explore programmes</Link>
      </div>
      <h2 className="text-lg font-semibold mb-4">Which are you here for?</h2>
      <Services />
    </div>
  </header>
);

export default Hero;
