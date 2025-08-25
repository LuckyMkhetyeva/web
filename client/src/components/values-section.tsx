import { Users, Heart, Lightbulb, Shield, Handshake, TreePine, Trophy } from "lucide-react";

export default function ValuesSection() {
  const values = [
    {
      icon: Users,
      title: "Unity",
      swahili: "Umoja",
      description: "Building collective strength through community collaboration and mutual support in education.",
      color: "from-deep-blue to-blue-700"
    },
    {
      icon: Heart,
      title: "Caring",
      swahili: "Kujitegemea",
      description: "Fostering compassion and empathy as foundational qualities for community leadership.",
      color: "from-red-500 to-pink-600"
    },
    {
      icon: Handshake,
      title: "Responsibility",
      swahili: "Ujima",
      description: "Taking collective responsibility for our community's challenges and triumphs.",
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: Lightbulb,
      title: "Purpose",
      swahili: "Nia",
      description: "Pursuing education with clear intention to benefit our community and future generations.",
      color: "from-golden-yellow to-amber-500"
    },
    {
      icon: TreePine,
      title: "Creativity",
      swahili: "Kuumba",
      description: "Encouraging innovation and creative problem-solving in all areas of learning.",
      color: "from-purple-500 to-indigo-600"
    },
    {
      icon: Shield,
      title: "Faith",
      swahili: "Imani",
      description: "Believing in our community's potential and the transformative power of education.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Trophy,
      title: "Excellence",
      swahili: "Ujamaa",
      description: "Striving for the highest standards in education, character, and community service.",
      color: "from-teal-500 to-cyan-600"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22%23f59e0b%22%20fill-opacity%3D%220.02%22%20fill-rule%3D%22evenodd%22%3E%3Cpath%20d%3D%22M20%2020c0-5.5-4.5-10-10-10s-10%204.5-10%2010%204.5%2010%2010%2010%2010-4.5%2010-10zm10%200c0-5.5-4.5-10-10-10s-10%204.5-10%2010%204.5%2010%2010%2010%2010-4.5%2010-10z%22/%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-6 py-3 bg-deep-blue/5 rounded-full mb-6">
            <span className="text-deep-blue font-semibold tracking-wide text-sm uppercase">Our Foundation</span>
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-6xl text-charcoal mb-8 tracking-tight">
            Our <span className="text-golden-yellow">Values</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-golden-yellow to-amber-500 mx-auto mb-10 rounded-full"></div>
          <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Rooted in the Nguzo Saba principles, our values guide every aspect of education and community building at our institute.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
          {values.map((value, index) => (
            <div 
              key={index}
              className="group relative bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
              data-testid={`value-${value.title.toLowerCase()}`}
            >
              {/* Icon Background */}
              <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <value.icon className="h-8 w-8 text-white" />
              </div>
              
              {/* Content */}
              <div>
                <h3 className="font-heading font-bold text-xl text-charcoal mb-2 group-hover:text-deep-blue transition-colors">
                  {value.title}
                </h3>
                <p className="text-golden-yellow font-semibold text-sm mb-4 italic">
                  {value.swahili}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-transparent to-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-deep-blue via-blue-800 to-blue-900 rounded-2xl p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2230%22%20height%3D%2230%22%20viewBox%3D%220%200%2030%2030%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%20fill-rule%3D%22evenodd%22%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%2215%22%20r%3D%222%22/%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
            <div className="relative">
              <h3 className="font-heading font-bold text-3xl md:text-4xl mb-6">
                Join Our <span className="text-golden-yellow">Community</span>
              </h3>
              <p className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed text-blue-100">
                These values aren't just words on a page—they're lived experiences that shape every interaction, lesson, and milestone in our educational journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-golden-yellow hover:bg-amber-500 text-rich-brown font-bold rounded-xl transition-colors duration-300 shadow-lg hover:shadow-xl">
                  Learn More About Us
                </button>
                <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors duration-300 border border-white/20 backdrop-blur-sm">
                  Visit Our Campus
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}