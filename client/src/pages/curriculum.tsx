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
      <section className="py-20 bg-gradient-to-r from-deep-blue to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-bold text-5xl md:text-6xl mb-6">Curriculum</h1>
          <div className="w-24 h-1 bg-golden-yellow mx-auto mb-8"></div>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            World-class education designed to develop caring community leaders through academic excellence and creative expression.
          </p>
        </div>
      </section>

      {/* Academic Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-charcoal mb-6">Academic</h2>
            <div className="w-24 h-1 bg-golden-yellow mx-auto mb-8"></div>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Foundation of our comprehensive education, self-worth curricula ensuring every learner finds their passion and receives support to achieve their academic goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {academicPrograms.map((program, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                data-testid={`academic-program-${program.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {program.image ? (
                  <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${program.image})` }}>
                    <div className="h-full bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                ) : (
                  <div className="h-48 bg-gradient-to-br from-deep-blue to-blue-700"></div>
                )}
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-xl text-charcoal mb-2">{program.title}</h3>
                  <p className="text-deep-blue font-medium mb-3">{program.subtitle}</p>
                  <p className="text-sm text-golden-yellow font-semibold mb-3">{program.ages}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{program.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creative School Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-charcoal mb-6">Creative School</h2>
            <div className="w-24 h-1 bg-golden-yellow mx-auto mb-8"></div>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Nurturing creativity and innovation through specialized programs that develop artistic, technical, and entrepreneurial skills.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {creativePrograms.map((program, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                data-testid={`creative-program-${program.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {program.image ? (
                  <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${program.image})` }}>
                    <div className="h-full bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                ) : (
                  <div className="h-48 bg-gradient-to-br from-deep-blue to-blue-700 flex items-center justify-center">
                    <div className="w-16 h-16 bg-golden-yellow rounded-full flex items-center justify-center">
                      <program.icon className="h-8 w-8 text-rich-brown" />
                    </div>
                  </div>
                )}
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-xl text-charcoal mb-4">{program.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{program.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Approach */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading font-bold text-4xl text-charcoal mb-6">Our Learning Approach</h2>
              <div className="w-24 h-1 bg-golden-yellow mb-8"></div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-golden-yellow rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-rich-brown font-bold text-sm">L</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl text-charcoal mb-2">Leadership Development</h4>
                    <p className="text-gray-600">Empowering students to become confident leaders in their communities.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-golden-yellow rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-rich-brown font-bold text-sm">E</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl text-charcoal mb-2">Excellence in Education</h4>
                    <p className="text-gray-600">World-quality education that transforms lives and communities.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-golden-yellow rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-rich-brown font-bold text-sm">A</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl text-charcoal mb-2">Arts and Music Integration</h4>
                    <p className="text-gray-600">Creative expression as a core component of holistic development.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-golden-yellow rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-rich-brown font-bold text-sm">R</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl text-charcoal mb-2">Refuge and Safety</h4>
                    <p className="text-gray-600">Creating a safe, supportive environment for all learners.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-golden-yellow rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-rich-brown font-bold text-sm">N</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl text-charcoal mb-2">Nurturing Growth</h4>
                    <p className="text-gray-600">Individual attention and care for each student's unique journey.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-deep-blue to-blue-700 rounded-xl p-8 text-white">
              <h3 className="font-heading font-semibold text-2xl mb-6">Curriculum Highlights</h3>
              <ul className="space-y-4">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-golden-yellow rounded-full"></div>
                  <span>STEM Education with practical applications</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-golden-yellow rounded-full"></div>
                  <span>Justice and social awareness programs</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-golden-yellow rounded-full"></div>
                  <span>Agricultural and sustainability education</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-golden-yellow rounded-full"></div>
                  <span>Music and visual arts integration</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-golden-yellow rounded-full"></div>
                  <span>Community leadership training</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-golden-yellow rounded-full"></div>
                  <span>Entrepreneurship and life skills</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}