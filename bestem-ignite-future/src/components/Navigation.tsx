import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Lightbulb } from "lucide-react";
import RegistrationModal from "./RegistrationModal";
import { CODE_QUEST_URL } from "./CodeQuest";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Programmes", href: "/programs" },
    { name: "Vision", href: "/vision" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="fixed top-3 left-3 right-3 z-50">
      <div className="glass-nav rounded-2xl mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-[4.5rem]">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <img 
              src="/bestemicon.png" 
              alt="BeSTEM Logo" 
              className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
            />
            <span className="text-lg sm:text-2xl font-bold text-primary whitespace-nowrap">BeSTEM Innovation Hub</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center space-x-7">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-base font-medium transition-all relative ${
                    isActive 
                      ? "text-primary font-semibold" 
                      : "text-gray-700 hover:text-primary"
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"></span>
                  )}
                </Link>
              );
            })}
            <a href={CODE_QUEST_URL} className="rounded-md border-2 border-primary text-primary font-semibold px-4 py-1.5 whitespace-nowrap">Code Quest</a>
            <Button 
              variant="hero" 
              size="default" 
              onClick={() => setIsRegistrationOpen(true)}
              className="ml-4 shadow-md hover:shadow-lg transition-shadow"
            >
              Enrol a child
            </Button>
          </div>
          
          <RegistrationModal open={isRegistrationOpen} onOpenChange={setIsRegistrationOpen} />

          {/* Mobile menu button */}
          <div className="xl:hidden">
            <Button
              variant="ghost"
              size="icon"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="hover:bg-primary/10"
            >
              {isMenuOpen ? <X className="w-6 h-6 text-primary" /> : <Menu className="w-6 h-6 text-primary" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="xl:hidden py-6 border-t border-border">
            <div className="flex flex-col space-y-5">
              {navItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`text-base font-medium transition-colors ${
                      isActive 
                        ? "text-primary font-semibold" 
                        : "text-gray-700 hover:text-primary"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <a href={CODE_QUEST_URL} className="self-start rounded-md border-2 border-primary text-primary font-semibold px-4 py-1.5">Code Quest</a>
              <Button 
                variant="hero" 
                size="default" 
                className="self-start shadow-md"
                onClick={() => {
                  setIsRegistrationOpen(true);
                  setIsMenuOpen(false);
                }}
              >
                Enrol a child
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;