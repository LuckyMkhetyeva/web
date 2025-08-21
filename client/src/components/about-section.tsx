import { Crown, GraduationCap, Music, Home, Heart } from "lucide-react";

export default function AboutSection() {
  const learnPoints = [
    {
      icon: Crown,
      title: "Leadership",
      description: "Developing confident, capable leaders for tomorrow"
    },
    {
      icon: GraduationCap,
      title: "Education",
      description: "World-quality education that transforms lives"
    },
    {
      icon: Music,
      title: "Arts and Music",
      description: "Creative expression and cultural enrichment"
    },
    {
      icon: Home,
      title: "Refuge",
      description: "A safe space for growth and learning"
    },
    {
      icon: Heart,
      title: "Nurture",
      description: "Caring support for holistic development"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50" data-testid="about-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-charcoal mb-6">Our Story</h2>
          <div className="w-24 h-1 bg-golden-yellow mx-auto mb-8"></div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Students engaged in learning at Nguzo Saba Institute" 
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="about-image"
            />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-3xl text-charcoal mb-6">
              Nguzo Saba Institute is a Khayelitsha school that offers an alternative to mainstream education.
            </h3>
            <p className="text-lg text-gray-700 mb-6" data-testid="about-description-1">
              We groom leaders to change their communities through a world-quality transformative education, emphasizing justice, STEM education, agriculture, music, and visual arts in underserved communities.
            </p>
            <p className="text-lg text-gray-700 mb-8" data-testid="about-description-2">
              Since 2023, we have been providing a service that we have summarized in the acronym <strong>LEARN</strong>:
            </p>
            
            <div className="space-y-4">
              {learnPoints.map((point, index) => (
                <div key={index} className="flex items-start space-x-4" data-testid={`learn-point-${point.title.toLowerCase()}`}>
                  <div className="w-8 h-8 bg-golden-yellow rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <point.icon className="h-4 w-4 text-rich-brown" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl text-charcoal">{point.title}</h4>
                    <p className="text-gray-600">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
