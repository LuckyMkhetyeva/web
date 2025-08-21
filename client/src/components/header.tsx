import { useState } from "react";
import { Menu, X, TreePine } from "lucide-react";
import logoPath from "@assets/logo_1755766431627.png";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3" data-testid="header-logo">
            <img 
              src={logoPath} 
              alt="Nguzo Saba Institute Logo" 
              className="w-12 h-12 object-contain"
            />
            <div>
              <h1 className="font-heading font-bold text-xl text-charcoal">Nguzo Saba Institute</h1>
              <p className="text-sm text-gray-600">Creating Caring Community Leaders</p>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('home')} 
              className="nav-link text-charcoal hover:text-deep-blue font-medium"
              data-testid="nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              className="nav-link text-charcoal hover:text-deep-blue font-medium"
              data-testid="nav-about"
            >
              Our Story
            </button>
            <button 
              onClick={() => scrollToSection('programs')} 
              className="nav-link text-charcoal hover:text-deep-blue font-medium"
              data-testid="nav-programs"
            >
              Programs
            </button>
            <button 
              onClick={() => scrollToSection('partners')} 
              className="nav-link text-charcoal hover:text-deep-blue font-medium"
              data-testid="nav-partners"
            >
              Partners
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="nav-link text-charcoal hover:text-deep-blue font-medium"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </div>
          
          {/* CTA Button */}
          <div className="hidden md:block">
            <button 
              onClick={() => scrollToSection('contact')} 
              className="btn-primary text-white px-6 py-2 rounded-full font-medium"
              data-testid="button-partner-with-us"
            >
              Partner With Us
            </button>
          </div>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2" 
            onClick={toggleMobileMenu}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4" data-testid="mobile-menu">
            <div className="flex flex-col space-y-3">
              <button 
                onClick={() => scrollToSection('home')} 
                className="text-charcoal hover:text-deep-blue font-medium py-2 text-left"
                data-testid="mobile-nav-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')} 
                className="text-charcoal hover:text-deep-blue font-medium py-2 text-left"
                data-testid="mobile-nav-about"
              >
                Our Story
              </button>
              <button 
                onClick={() => scrollToSection('programs')} 
                className="text-charcoal hover:text-deep-blue font-medium py-2 text-left"
                data-testid="mobile-nav-programs"
              >
                Programs
              </button>
              <button 
                onClick={() => scrollToSection('partners')} 
                className="text-charcoal hover:text-deep-blue font-medium py-2 text-left"
                data-testid="mobile-nav-partners"
              >
                Partners
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="text-charcoal hover:text-deep-blue font-medium py-2 text-left"
                data-testid="mobile-nav-contact"
              >
                Contact
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="btn-primary text-white px-6 py-2 rounded-full font-medium text-center mt-2"
                data-testid="mobile-button-partner-with-us"
              >
                Partner With Us
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
