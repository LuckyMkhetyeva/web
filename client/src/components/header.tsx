import { useState } from "react";
import { Menu, X, TreePine } from "lucide-react";
import { Link, useLocation } from "wouter";
import logoPath from "@assets/logo_1755766760100.png";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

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

  const isHomePage = location === '/';

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer" data-testid="header-logo">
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
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link href="/">
              <span className="nav-link text-charcoal hover:text-deep-blue font-medium cursor-pointer" data-testid="nav-home">
                Home
              </span>
            </Link>
            <Link href="/curriculum">
              <span className="nav-link text-charcoal hover:text-deep-blue font-medium cursor-pointer" data-testid="nav-curriculum">
                Curriculum
              </span>
            </Link>
            <Link href="/admissions">
              <span className="nav-link text-charcoal hover:text-deep-blue font-medium cursor-pointer" data-testid="nav-admissions">
                Admissions
              </span>
            </Link>
            {isHomePage && (
              <>
                <button 
                  onClick={() => scrollToSection('about')} 
                  className="nav-link text-charcoal hover:text-deep-blue font-medium"
                  data-testid="nav-about"
                >
                  Our Story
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
              </>
            )}
          </div>
          
          {/* CTA Button */}
          <div className="hidden md:block">
            {isHomePage ? (
              <button 
                onClick={() => scrollToSection('contact')} 
                className="btn-primary text-white px-6 py-2 rounded-full font-medium"
                data-testid="button-partner-with-us"
              >
                Partner With Us
              </button>
            ) : (
              <Link href="/admissions">
                <span className="btn-primary text-white px-6 py-2 rounded-full font-medium cursor-pointer" data-testid="button-apply-now">
                  Apply Now
                </span>
              </Link>
            )}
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
              <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                <span className="text-charcoal hover:text-deep-blue font-medium py-2 text-left block" data-testid="mobile-nav-home">
                  Home
                </span>
              </Link>
              <Link href="/curriculum" onClick={() => setIsMobileMenuOpen(false)}>
                <span className="text-charcoal hover:text-deep-blue font-medium py-2 text-left block" data-testid="mobile-nav-curriculum">
                  Curriculum
                </span>
              </Link>
              <Link href="/admissions" onClick={() => setIsMobileMenuOpen(false)}>
                <span className="text-charcoal hover:text-deep-blue font-medium py-2 text-left block" data-testid="mobile-nav-admissions">
                  Admissions
                </span>
              </Link>
              {isHomePage && (
                <>
                  <button 
                    onClick={() => scrollToSection('about')} 
                    className="text-charcoal hover:text-deep-blue font-medium py-2 text-left"
                    data-testid="mobile-nav-about"
                  >
                    Our Story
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
                </>
              )}
              {isHomePage ? (
                <button 
                  onClick={() => scrollToSection('contact')} 
                  className="btn-primary text-white px-6 py-2 rounded-full font-medium text-center mt-2"
                  data-testid="mobile-button-partner-with-us"
                >
                  Partner With Us
                </button>
              ) : (
                <Link href="/admissions" onClick={() => setIsMobileMenuOpen(false)}>
                  <span className="btn-primary text-white px-6 py-2 rounded-full font-medium text-center mt-2 block" data-testid="mobile-button-apply-now">
                    Apply Now
                  </span>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
