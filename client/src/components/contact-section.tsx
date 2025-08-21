import { MapPin, Mail, Phone, Facebook, Twitter, Instagram, Youtube, Presentation, Laptop, Users, Handshake } from "lucide-react";

export default function ContactSection() {
  const partnershipOptions = [
    {
      title: "Educational Support",
      icon: Presentation
    },
    {
      title: "Technology Donations",
      icon: Laptop
    },
    {
      title: "Volunteer Programs",
      icon: Users
    },
    {
      title: "Corporate Partnerships",
      icon: Handshake
    }
  ];

  return (
    <section id="contact" className="py-20 bg-deep-blue text-white" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6">Partner With Us</h2>
          <div className="w-24 h-1 bg-golden-yellow mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join us in transforming education and building community leaders. Together, we can create lasting change.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="font-heading font-semibold text-3xl mb-8">Get In Touch</h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4" data-testid="contact-location">
                <div className="w-12 h-12 bg-golden-yellow rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-rich-brown" />
                </div>
                <div>
                  <h4 className="font-semibold text-xl mb-2">Location</h4>
                  <p className="text-gray-300">Khayelitsha, Cape Town, South Africa</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4" data-testid="contact-email">
                <div className="w-12 h-12 bg-golden-yellow rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="h-6 w-6 text-rich-brown" />
                </div>
                <div>
                  <h4 className="font-semibold text-xl mb-2">Email</h4>
                  <p className="text-gray-300">info@nguzosabainstitute.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4" data-testid="contact-phone">
                <div className="w-12 h-12 bg-golden-yellow rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-rich-brown" />
                </div>
                <div>
                  <h4 className="font-semibold text-xl mb-2">Phone</h4>
                  <p className="text-gray-300">+27 (0) 21 123 4567</p>
                </div>
              </div>
            </div>
            
            {/* Social Media Links */}
            <div className="mt-8">
              <h4 className="font-semibold text-xl mb-4">Follow Us</h4>
              <div className="flex space-x-4" data-testid="social-media-links">
                <a href="#" className="w-12 h-12 bg-golden-yellow rounded-full flex items-center justify-center hover:bg-warm-amber transition-colors" data-testid="social-facebook">
                  <Facebook className="h-6 w-6 text-rich-brown" />
                </a>
                <a href="#" className="w-12 h-12 bg-golden-yellow rounded-full flex items-center justify-center hover:bg-warm-amber transition-colors" data-testid="social-twitter">
                  <Twitter className="h-6 w-6 text-rich-brown" />
                </a>
                <a href="#" className="w-12 h-12 bg-golden-yellow rounded-full flex items-center justify-center hover:bg-warm-amber transition-colors" data-testid="social-instagram">
                  <Instagram className="h-6 w-6 text-rich-brown" />
                </a>
                <a href="#" className="w-12 h-12 bg-golden-yellow rounded-full flex items-center justify-center hover:bg-warm-amber transition-colors" data-testid="social-youtube">
                  <Youtube className="h-6 w-6 text-rich-brown" />
                </a>
              </div>
            </div>
          </div>
          
          {/* Partnership & Donation */}
          <div>
            <h3 className="font-heading font-semibold text-3xl mb-8">Support Our Mission</h3>
            
            <div className="bg-white bg-opacity-10 rounded-xl p-8 backdrop-blur-sm">
              <h4 className="font-semibold text-2xl mb-4">Make a Difference</h4>
              <p className="text-gray-300 mb-6">
                Your support helps us provide world-class education to students in Khayelitsha. Every contribution makes a lasting impact on our community.
              </p>
              
              <div className="space-y-4">
                <button className="btn-primary text-white px-8 py-4 rounded-full font-semibold text-lg w-full" data-testid="button-give-gift">
                  Give a Gift
                </button>
                <button className="bg-white text-deep-blue px-8 py-4 rounded-full font-semibold text-lg w-full hover:bg-gray-100 transition-colors" data-testid="button-become-partner">
                  Become a Partner
                </button>
              </div>
            </div>
            
            {/* Quick Partnership Options */}
            <div className="mt-8 space-y-4">
              <h4 className="font-semibold text-xl">Partnership Opportunities</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {partnershipOptions.map((option, index) => (
                  <div 
                    key={index} 
                    className="bg-white bg-opacity-10 rounded-lg p-4 text-center"
                    data-testid={`partnership-${option.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <option.icon className="h-8 w-8 text-golden-yellow mb-2 mx-auto" />
                    <p className="font-medium">{option.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
