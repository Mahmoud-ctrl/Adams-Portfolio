import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Check if we've scrolled past the hero section (assuming hero is ~100vh)
      setIsScrolled(window.scrollY > window.innerHeight * 0.8);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Work", href: "#work" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        isScrolled 
          ? 'translate-y-0 opacity-100' 
          : 'translate-y-0 opacity-100'
      }`}>
        <div className={`mx-auto px-6 transition-all duration-500 ease-out ${
          isScrolled 
            ? 'max-w-4xl mt-4' 
            : 'max-w-7xl mt-0'
        }`}>
          <div className={`relative transition-all duration-500 ease-out ${
            isScrolled
              ? 'bg-background/80 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl shadow-primary/10'
              : 'bg-transparent'
          }`}>
            <div className="flex items-center justify-between h-16 px-6">
              {/* Logo */}
              <div className="flex-shrink-0">
                <a href="#home" className="group flex items-center space-x-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                    isScrolled 
                      ? 'bg-primary text-primary-foreground group-hover:scale-110' 
                      : 'bg-primary/20 text-primary group-hover:bg-primary group-hover:text-primary-foreground'
                  }`}>
                    AA
                  </div>
                  <span className={`font-bold text-lg transition-colors duration-300 ${
                    isScrolled 
                      ? 'text-foreground' 
                      : 'text-white'
                  }`}>
                    Adam Alameh
                  </span>
                </a>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-8">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className={`px-3 py-2 text-sm font-medium transition-all duration-300 hover:scale-105 relative group ${
                        isScrolled
                          ? 'text-foreground/70 hover:text-primary'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {link.name}
                      <div className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                        isScrolled ? 'bg-primary' : 'bg-white'
                      }`} />
                    </a>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <div className="hidden md:block">
                <Button
                  size="sm"
                  className={`transition-all duration-300 hover:scale-105 ${
                    isScrolled
                      ? 'bg-primary text-primary-foreground hover:shadow-lg'
                      : 'bg-white/10 text-white border border-white/20 hover:bg-white hover:text-foreground backdrop-blur-sm'
                  }`}
                >
                  Let's Work Together
                </Button>
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className={`p-2 rounded-md transition-all duration-300 relative w-10 h-10 flex items-center justify-center ${
                    isScrolled
                      ? 'text-foreground hover:bg-primary/10'
                      : 'text-white hover:bg-white/10'
                  }`}
                  aria-expanded={isMenuOpen}
                >
                  <span className="sr-only">
                    {isMenuOpen ? 'Close main menu' : 'Open main menu'}
                  </span>
                  <div className="w-6 h-6 flex flex-col justify-center items-center">
                    <span className={`block h-0.5 w-6 transform transition-all duration-300 ease-in-out ${
                      isMenuOpen 
                        ? 'rotate-45 translate-y-0.5' 
                        : '-translate-y-1.5'
                    } ${isScrolled ? 'bg-foreground' : 'bg-white'}`} />
                    <span className={`block h-0.5 w-6 transform transition-all duration-300 ease-in-out ${
                      isMenuOpen ? 'opacity-0' : 'opacity-100'
                    } ${isScrolled ? 'bg-foreground' : 'bg-white'}`} />
                    <span className={`block h-0.5 w-6 transform transition-all duration-300 ease-in-out ${
                      isMenuOpen 
                        ? '-rotate-45 -translate-y-0.5' 
                        : 'translate-y-1.5'
                    } ${isScrolled ? 'bg-foreground' : 'bg-white'}`} />
                  </div>
                </button>
              </div>
            </div>

            {/* Mobile Navigation Menu */}
            <div className={`md:hidden transition-all duration-300 ease-out overflow-hidden ${
              isMenuOpen 
                ? 'max-h-96 opacity-100' 
                : 'max-h-0 opacity-0'
            }`}>
              <div className={`px-6 py-4 space-y-1 ${
                isScrolled 
                  ? 'border-t border-border/50' 
                  : 'bg-black/20 backdrop-blur-sm rounded-b-2xl mt-2'
              }`}>
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`block px-3 py-2 text-base font-medium transition-all duration-300 hover:scale-105 hover:translate-x-2 ${
                      isScrolled
                        ? 'text-foreground/70 hover:text-primary hover:bg-primary/5 rounded-lg'
                        : 'text-white/80 hover:text-white hover:bg-white/10 rounded-lg'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-4">
                  <Button
                    size="sm"
                    className={`w-full transition-all duration-300 ${
                      isScrolled
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-white/10 text-white border border-white/20 hover:bg-white hover:text-foreground backdrop-blur-sm'
                    }`}
                  >
                    Let's Work Together
                  </Button>
                </div>
              </div>
            </div>

            {/* Floating indicator */}
            {isScrolled && (
              <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2">
                <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full opacity-60" />
              </div>
            )}
          </div>
        </div>
      </nav>

      <style>{`
        @keyframes slideDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-slide-down {
          animation: slideDown 0.5s ease-out;
        }

        .animate-scale-in {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default Navbar;