import Header from "@/components/header";
import Footer from "@/components/footer";
import { Calendar, Users, DollarSign, FileText, Phone, Mail, MapPin, CheckCircle } from "lucide-react";

export default function Admissions() {
  const feeStructure = [
    {
      level: "Early Years School",
      grades: "Grade R - 3",
      fees: "R4000 per year",
      monthlyFee: "R400 per month",
      color: "bg-blue-600"
    },
    {
      level: "Primary School", 
      grades: "Grade 4 - 7",
      fees: "R6000 per year",
      monthlyFee: "R500 per month",
      color: "bg-orange-500"
    },
    {
      level: "Lower Secondary School",
      grades: "Grade 8 - 9", 
      fees: "R8000 per year",
      monthlyFee: "R800 per month",
      color: "bg-yellow-500"
    },
    {
      level: "Senior School",
      grades: "Grade 10 - 12",
      fees: "R12000 per year",
      monthlyFee: "R1000 per month", 
      color: "bg-green-600"
    }
  ];

  const admissionSteps = [
    {
      step: "1",
      title: "Submit Application",
      description: "Complete our online application form with all required documents."
    },
    {
      step: "2", 
      title: "Assessment Interview",
      description: "Meet with our admissions team to discuss your child's needs and goals."
    },
    {
      step: "3",
      title: "School Visit",
      description: "Tour our facilities and meet our teaching staff and current students."
    },
    {
      step: "4",
      title: "Enrollment Confirmation", 
      description: "Receive acceptance letter and complete enrollment process."
    }
  ];

  const requirements = [
    "Birth certificate copy",
    "Previous school reports (if applicable)",
    "Immunization records",
    "Parent/guardian identification",
    "Proof of residence",
    "Two passport-size photographs"
  ];

  return (
    <div className="min-h-screen bg-warm-white">
      <Header />
      
      {/* Hero Section */}
      <section 
        className="py-32 bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: `linear-gradient(rgba(27, 79, 114, 0.8), rgba(27, 79, 114, 0.8)), url('https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600')`
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="font-heading font-bold text-5xl md:text-6xl mb-6">Admissions</h1>
          <div className="w-24 h-1 bg-golden-yellow mx-auto mb-8"></div>
          <div className="bg-golden-yellow text-rich-brown px-8 py-4 rounded-full inline-block mb-6">
            <p className="font-semibold text-xl">Open for 2025</p>
          </div>
          <div className="bg-white text-deep-blue px-8 py-3 rounded-full inline-block">
            <button className="font-semibold text-lg" data-testid="button-apply-here">Apply Here</button>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-charcoal mb-6">Fee Structure</h2>
            <div className="w-24 h-1 bg-golden-yellow mx-auto mb-8"></div>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Quality education made accessible. Our competitive fees ensure that transformative education is within reach for families in our community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {feeStructure.map((fee, index) => (
              <div 
                key={index} 
                className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                data-testid={`fee-structure-${fee.level.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className={`${fee.color} text-white p-6 text-center`}>
                  <h3 className="font-heading font-semibold text-lg mb-2">{fee.level}</h3>
                  <p className="text-sm opacity-90">{fee.grades}</p>
                </div>
                <div className="bg-white p-6 text-center">
                  <div className="mb-4">
                    <p className="text-2xl font-bold text-charcoal mb-1">{fee.fees}</p>
                    <p className="text-gray-600">Annual Fee</p>
                  </div>
                  <div className="border-t pt-4">
                    <p className="text-lg font-semibold text-deep-blue">{fee.monthlyFee}</p>
                    <p className="text-sm text-gray-600">Monthly Option</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="btn-primary text-white px-8 py-4 rounded-full font-semibold text-lg" data-testid="button-apply-now">
              Apply Now
            </button>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-charcoal mb-6">Admission Process</h2>
            <div className="w-24 h-1 bg-golden-yellow mx-auto mb-8"></div>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Our straightforward admission process is designed to welcome new families into the Nguzo Saba community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {admissionSteps.map((step, index) => (
              <div 
                key={index} 
                className="text-center"
                data-testid={`admission-step-${step.step}`}
              >
                <div className="w-16 h-16 bg-golden-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-rich-brown font-bold text-xl">{step.step}</span>
                </div>
                <h3 className="font-heading font-semibold text-xl text-charcoal mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements and Contact */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Requirements */}
            <div>
              <h2 className="font-heading font-bold text-3xl text-charcoal mb-6">Application Requirements</h2>
              <div className="w-24 h-1 bg-golden-yellow mb-8"></div>
              <p className="text-gray-700 mb-8">
                Please ensure you have the following documents ready when submitting your application:
              </p>
              
              <div className="space-y-4">
                {requirements.map((requirement, index) => (
                  <div 
                    key={index} 
                    className="flex items-center space-x-3"
                    data-testid={`requirement-${index}`}
                  >
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{requirement}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-yellow-50 rounded-lg border-l-4 border-golden-yellow">
                <p className="text-sm text-gray-700">
                  <strong>Note:</strong> All documents should be certified copies. Original documents will be verified during the school visit.
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="font-heading font-bold text-3xl text-charcoal mb-6">Contact Admissions</h2>
              <div className="w-24 h-1 bg-golden-yellow mb-8"></div>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4" data-testid="admissions-address">
                  <div className="w-12 h-12 bg-golden-yellow rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-rich-brown" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-charcoal mb-2">Visit Us</h4>
                    <p className="text-gray-600">2 Havana Street, Village Heights, Khayelitsha</p>
                    <p className="text-gray-600">Cape Town, South Africa, 7784</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4" data-testid="admissions-phone">
                  <div className="w-12 h-12 bg-golden-yellow rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-rich-brown" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-charcoal mb-2">Call Us</h4>
                    <p className="text-gray-600">Phone: +27 21 361 8443</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4" data-testid="admissions-email">
                  <div className="w-12 h-12 bg-golden-yellow rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-rich-brown" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-charcoal mb-2">Email Us</h4>
                    <p className="text-gray-600">admissions@nguzosabainstitute.com</p>
                    <p className="text-gray-600">www.nguzo.co.za</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-deep-blue rounded-xl p-6 text-white">
                <h4 className="font-heading font-semibold text-xl mb-4">Nguzo Saba Schools</h4>
                <p className="text-gray-300 text-sm mb-4">BBC: 2020/606204/08</p>
                <p className="text-gray-300 text-sm mb-4">Tax Number: 0205600/07</p>
                <p className="text-gray-300 text-sm">© 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}