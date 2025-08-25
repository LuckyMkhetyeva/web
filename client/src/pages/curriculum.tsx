import Header from "@/components/header";
import Footer from "@/components/footer";
import { GraduationCap, Users, BookOpen, Trophy, Music, Code, Sprout, Palette } from "lucide-react";
import seniorImagePath from "@assets/senior_1755770227972.jpg";
import primaryImagePath from "@assets/primary_1755770227975.jpg";
import lowerSecondaryImagePath from "@assets/image_1755770316538.png";
import earlyYearsImagePath from "@assets/image_1755770365553.png";
import musicSchoolImagePath from "@assets/image_1755770578156.png";
import codingRoboticsImagePath from "@assets/image_1755770610922.png";
import agricultureEntrepreneurImagePath from "@assets/image_1755770786094.png";
import visualArtsImagePath from "@assets/image_1755770914949.png";

export default function Curriculum() {
  const academicPrograms = [
    {
      title: "Early Years School",
      subtitle: "Foundation Years",
      description: "Building strong foundations through play-based learning and holistic development approaches.",
      ages: "Ages 3-6",
      icon: Users,
      image: earlyYearsImagePath
    },
    {
      title: "Primary School", 
      subtitle: "Elementary Education",
      description: "Comprehensive curriculum focusing on literacy, numeracy, and creative expression.",
      ages: "Ages 7-13",
      icon: BookOpen,
      image: primaryImagePath
    },
    {
      title: "Lower Secondary School",
      subtitle: "Intermediate Phase",
      description: "Preparing students for advanced learning with specialized subject introduction.",
      ages: "Ages 14-16", 
      icon: GraduationCap,
      image: lowerSecondaryImagePath
    },
    {
      title: "Senior School",
      subtitle: "Matric Level",
      description: "Advanced curriculum preparing students for tertiary education and careers.",
      ages: "Ages 17-18",
      icon: Trophy,
      image: seniorImagePath
    }
  ];

  const creativePrograms = [
    {
      title: "Music School",
      description: "Learn various instruments, music theory, and performance skills in our fully equipped music studio.",
      icon: Music,
      image: musicSchoolImagePath
    },
    {
      title: "Coding and Robotics", 
      description: "Hands-on programming and robotics education preparing students for the digital future.",
      icon: Code,
      image: codingRoboticsImagePath
    },
    {
      title: "Agriculture and Entrepreneurship",
      description: "Sustainable farming techniques combined with business skills for community development.",
      icon: Sprout,
      image: agricultureEntrepreneurImagePath
    },
    {
      title: "Visual Arts",
      description: "Creative expression through painting, sculpture, digital art, and traditional African arts.",
      icon: Palette,
      image: visualArtsImagePath
    }
  ];

  return (
    <div className="min-h-screen bg-warm-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-gradient-to-br from-deep-blue via-blue-800 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%224%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-8">
            <span className="text-golden-yellow font-medium tracking-wide">WORLD-CLASS EDUCATION</span>
          </div>
          <h1 className="font-heading font-bold text-5xl md:text-7xl mb-8 tracking-tight">
            Our <span className="text-golden-yellow">Curriculum</span>
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-golden-yellow to-amber-500 mx-auto mb-10 rounded-full"></div>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed text-blue-100">
            Transformative education that develops caring community leaders through academic excellence, creative expression, and practical skills for the future.
          </p>
        </div>
      </section>

      {/* Academic Section */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 bg-deep-blue/5 rounded-full mb-6">
              <span className="text-deep-blue font-semibold tracking-wide text-sm uppercase">Academic Programs</span>
            </div>
            <h2 className="font-heading font-bold text-4xl md:text-6xl text-charcoal mb-8 tracking-tight">
              Academic <span className="text-deep-blue">Excellence</span>
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-golden-yellow to-amber-500 mx-auto mb-10 rounded-full"></div>
            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Foundation of our comprehensive education, ensuring every learner finds their passion and receives world-class support to achieve their academic goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {academicPrograms.map((program, index) => (
              <div 
                key={index} 
                className="group bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
                data-testid={`academic-program-${program.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {program.image ? (
                  <div className="relative h-56 bg-cover bg-center overflow-hidden" style={{ backgroundImage: `url(${program.image})` }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    <div className="absolute inset-0 bg-deep-blue/10 group-hover:bg-deep-blue/20 transition-colors duration-300"></div>
                    <div className="absolute top-4 right-4">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <program.icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-56 bg-gradient-to-br from-deep-blue to-blue-700"></div>
                )}
                <div className="p-8">
                  <div className="mb-4">
                    <h3 className="font-heading font-bold text-xl text-charcoal mb-2 group-hover:text-deep-blue transition-colors">{program.title}</h3>
                    <p className="text-deep-blue font-semibold text-sm uppercase tracking-wider mb-1">{program.subtitle}</p>
                    <div className="inline-flex items-center px-3 py-1 bg-golden-yellow/10 rounded-full">
                      <span className="text-golden-yellow font-bold text-xs">{program.ages}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{program.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creative School Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22%23f59e0b%22%20fill-opacity%3D%220.02%22%20fill-rule%3D%22evenodd%22%3E%3Cpath%20d%3D%22M20%2020c0-5.5-4.5-10-10-10s-10%204.5-10%2010%204.5%2010%2010%2010%2010-4.5%2010-10zm10%200c0-5.5-4.5-10-10-10s-10%204.5-10%2010%204.5%2010%2010%2010%2010-4.5%2010-10z%22/%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 bg-golden-yellow/10 rounded-full mb-6">
              <span className="text-golden-yellow font-semibold tracking-wide text-sm uppercase">Creative Programs</span>
            </div>
            <h2 className="font-heading font-bold text-4xl md:text-6xl text-charcoal mb-8 tracking-tight">
              Creative <span className="text-golden-yellow">Innovation</span>
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-golden-yellow to-amber-500 mx-auto mb-10 rounded-full"></div>
            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Nurturing creativity and innovation through specialized programs that develop artistic, technical, and entrepreneurial skills for tomorrow's leaders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {creativePrograms.map((program, index) => (
              <div 
                key={index} 
                className="group bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
                data-testid={`creative-program-${program.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {program.image ? (
                  <div className="relative h-56 bg-cover bg-center overflow-hidden" style={{ backgroundImage: `url(${program.image})` }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    <div className="absolute inset-0 bg-golden-yellow/10 group-hover:bg-golden-yellow/20 transition-colors duration-300"></div>
                    <div className="absolute top-4 right-4">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <program.icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-56 bg-gradient-to-br from-deep-blue to-blue-700 flex items-center justify-center">
                    <div className="w-16 h-16 bg-golden-yellow rounded-full flex items-center justify-center">
                      <program.icon className="h-8 w-8 text-rich-brown" />
                    </div>
                  </div>
                )}
                <div className="p-8">
                  <h3 className="font-heading font-bold text-xl text-charcoal mb-4 group-hover:text-golden-yellow transition-colors">{program.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{program.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Approach */}
      <section className="py-24 bg-gradient-to-br from-white via-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center px-6 py-3 bg-golden-yellow/10 rounded-full mb-6">
                <span className="text-golden-yellow font-semibold tracking-wide text-sm uppercase">Our Philosophy</span>
              </div>
              <h2 className="font-heading font-bold text-4xl md:text-5xl text-charcoal mb-8 tracking-tight">
                Our Learning <span className="text-golden-yellow">Approach</span>
              </h2>
              <div className="w-32 h-1.5 bg-gradient-to-r from-golden-yellow to-amber-500 mb-10 rounded-full"></div>
              <div className="space-y-8">
                <div className="group flex items-start space-x-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-golden-yellow to-amber-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <span className="text-white font-bold text-lg">L</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-charcoal mb-3 group-hover:text-golden-yellow transition-colors">Leadership Development</h4>
                    <p className="text-gray-600 leading-relaxed">Empowering students to become confident leaders and change-makers in their communities through practical leadership experiences.</p>
                  </div>
                </div>
                <div className="group flex items-start space-x-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-deep-blue to-blue-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <span className="text-white font-bold text-lg">E</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-charcoal mb-3 group-hover:text-deep-blue transition-colors">Excellence in Education</h4>
                    <p className="text-gray-600 leading-relaxed">World-quality education that transforms lives and builds stronger communities through academic rigor and innovation.</p>
                  </div>
                </div>
                <div className="group flex items-start space-x-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <span className="text-white font-bold text-lg">A</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-charcoal mb-3 group-hover:text-amber-600 transition-colors">Arts and Music Integration</h4>
                    <p className="text-gray-600 leading-relaxed">Creative expression as a core component of holistic development, fostering innovation and cultural appreciation.</p>
                  </div>
                </div>
                <div className="group flex items-start space-x-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <span className="text-white font-bold text-lg">R</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-charcoal mb-3 group-hover:text-green-600 transition-colors">Refuge and Safety</h4>
                    <p className="text-gray-600 leading-relaxed">Creating a safe, supportive environment where all learners can thrive and reach their full potential.</p>
                  </div>
                </div>
                <div className="group flex items-start space-x-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <span className="text-white font-bold text-lg">N</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-charcoal mb-3 group-hover:text-purple-600 transition-colors">Nurturing Growth</h4>
                    <p className="text-gray-600 leading-relaxed">Individual attention and personalized care for each student's unique learning journey and personal development.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative bg-gradient-to-br from-deep-blue via-blue-800 to-blue-900 rounded-2xl p-10 text-white shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2230%22%20height%3D%2230%22%20viewBox%3D%220%200%2030%2030%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%20fill-rule%3D%22evenodd%22%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%2215%22%20r%3D%222%22/%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
              <div className="relative">
                <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
                  <span className="text-golden-yellow font-semibold text-sm tracking-wide">CURRICULUM HIGHLIGHTS</span>
                </div>
                <h3 className="font-heading font-bold text-3xl mb-8">What Makes Us <span className="text-golden-yellow">Special</span></h3>
                <ul className="space-y-5">
                  <li className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-golden-yellow rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-lg leading-relaxed">STEM Education with practical applications and real-world problem solving</span>
                  </li>
                  <li className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-golden-yellow rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-lg leading-relaxed">Justice and social awareness programs for community impact</span>
                  </li>
                  <li className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-golden-yellow rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-lg leading-relaxed">Agricultural and sustainability education for environmental stewardship</span>
                  </li>
                  <li className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-golden-yellow rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-lg leading-relaxed">Music and visual arts integration for creative expression</span>
                  </li>
                  <li className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-golden-yellow rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-lg leading-relaxed">Community leadership training and character development</span>
                  </li>
                  <li className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-golden-yellow rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-lg leading-relaxed">Entrepreneurship and life skills for future success</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}