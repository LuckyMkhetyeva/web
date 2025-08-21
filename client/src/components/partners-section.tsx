import partnerLogosPath from "@assets/image_1755769362363.png";

export default function PartnersSection() {
  const partners = [
    {
      name: "UYesu Unathi Projects",
      url: "https://www.facebook.com/groups/1596471427302190/"
    },
    {
      name: "Swiss School System",
      url: "https://school-sys.org/en/"
    },
    {
      name: "New City Networks",
      url: "https://www.newcitynetworks.org/"
    },
    {
      name: "Siyafunda Education Foundation",
      url: "https://www.linkedin.com/company/siyafunda-education-foundation/?originalSubdomain=za"
    },
    {
      name: "CoderLevelUp",
      url: "https://coderlevelup.org/"
    },
    {
      name: "Mercer on Mission Computer Science",
      url: "https://mom.mercer.edu/south-africa-computer-science/"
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
        
        <div className="flex justify-center">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-5xl w-full">
            <img 
              src={partnerLogosPath} 
              alt="Our Partners: UYesu Unathi Projects, Swiss School System, New City Networks, Siyafunda, CoderLevelUp, Mercer on Mission" 
              className="w-full h-auto"
              data-testid="partner-logos"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
