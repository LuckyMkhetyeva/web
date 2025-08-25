import { TreePine } from "lucide-react";
import { Link, useLocation } from "wouter";
import logoPath from "@assets/logo_1755766760100.png";
import termsDocumentPath from "@assets/Terms of Use for Nguzo Saba Schools_1756107500015.pdf";

export default function Footer() {
  const [location] = useLocation();
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isHomePage = location === '/';

  return (
    <footer className="bg-charcoal text-white py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4" data-testid="footer-logo">
              <img 
                src={logoPath} 
                alt="Nguzo Saba Institute Logo" 
                className="w-10 h-10 object-contain"
              />
              <div>
                <h3 className="font-heading font-bold text-xl">Nguzo Saba Institute</h3>
                <p className="text-sm text-gray-400">Creating Caring Community Leaders</p>
              </div>
            </div>
            <p className="text-gray-400 max-w-md" data-testid="footer-description">
              Transforming lives through world-quality education, emphasizing justice, STEM education, agriculture, music, and visual arts in underserved communities.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <span className="text-gray-400 hover:text-golden-yellow transition-colors cursor-pointer" data-testid="footer-link-home">
                    Home
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/curriculum">
                  <span className="text-gray-400 hover:text-golden-yellow transition-colors cursor-pointer" data-testid="footer-link-curriculum">
                    Curriculum
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/admissions">
                  <span className="text-gray-400 hover:text-golden-yellow transition-colors cursor-pointer" data-testid="footer-link-admissions">
                    Admissions
                  </span>
                </Link>
              </li>
              {isHomePage && (
                <>
                  <li>
                    <button 
                      onClick={() => scrollToSection('about')} 
                      className="text-gray-400 hover:text-golden-yellow transition-colors"
                      data-testid="footer-link-about"
                    >
                      Our Story
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => scrollToSection('partners')} 
                      className="text-gray-400 hover:text-golden-yellow transition-colors"
                      data-testid="footer-link-partners"
                    >
                      Partners
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => scrollToSection('contact')} 
                      className="text-gray-400 hover:text-golden-yellow transition-colors"
                      data-testid="footer-link-contact"
                    >
                      Contact
                    </button>
                  </li>
                </>
              )}
              <li>
                <a 
                  href={termsDocumentPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-golden-yellow transition-colors cursor-pointer"
                  data-testid="footer-link-terms"
                >
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400 text-sm" data-testid="footer-contact-info">
              <li>Khayelitsha, Cape Town</li>
              <li>info@nguzosabainstitute.com</li>
              <li>+27 (0) 21 123 4567</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400" data-testid="footer-copyright">
            &copy; 2024 Nguzo Saba Institute. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
