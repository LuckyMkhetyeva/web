import { HandHeart, School, Network, BookOpen, Code, Laptop } from "lucide-react";

export default function PartnersSection() {
  const partners = [
    {
      name: "UYesu Unathi Projects",
      url: "https://www.facebook.com/groups/1596471427302190/",
      icon: HandHeart
    },
    {
      name: "Swiss School System",
      url: "https://school-sys.org/en/",
      icon: School
    },
    {
      name: "New City Networks",
      url: "https://www.newcitynetworks.org/",
      icon: Network
    },
    {
      name: "Siyafunda Education Foundation",
      url: "https://www.linkedin.com/company/siyafunda-education-foundation/?originalSubdomain=za",
      icon: BookOpen
    },
    {
      name: "CoderLevelUp",
      url: "https://coderlevelup.org/",
      icon: Code
    },
    {
      name: "Mercer on Mission Computer Science",
      url: "https://mom.mercer.edu/south-africa-computer-science/",
      icon: Laptop
    }
  ];

  return (
    <section id="partners" className="py-20 bg-gray-50" data-testid="partners-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-charcoal mb-6">Our Partners</h2>
          <div className="w-24 h-1 bg-golden-yellow mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Working together with organizations that share our vision for transformative education and community development.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner, index) => (
            <div 
              key={index} 
              className="partner-logo flex items-center justify-center p-4 bg-white rounded-lg shadow-sm"
              data-testid={`partner-${partner.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <a href={partner.url} target="_blank" rel="noopener noreferrer" className="block">
                <div className="text-center">
                  <partner.icon className="h-10 w-10 text-deep-blue mb-2 mx-auto" />
                  <p className="text-sm font-medium text-gray-700">{partner.name}</p>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
