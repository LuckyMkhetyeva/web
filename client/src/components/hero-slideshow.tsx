import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import groupPhotoPath from "@assets/IMG_9932_1755766431631.jpg";
import stemPhotoPath from "@assets/NS_Day6-22_1755766431630.jpg";
import musicPhotoPath from "@assets/music_1755766431631.jpg";
import technologyPhotoPath from "@assets/NS_Day6-20_1755766431629.jpg";

const slides = [
  {
    id: 1,
    image: groupPhotoPath,
    title: "Creating Caring Community Leaders",
    subtitle: "World-quality transformative education in Khayelitsha",
    primaryCta: "Learn Our Story",
    secondaryCta: "Get Involved",
    primaryAction: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }),
    secondaryAction: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  },
  {
    id: 2,
    image: technologyPhotoPath,
    title: "STEM Education Excellence",
    subtitle: "Preparing students for the future through technology and innovation",
    primaryCta: "Explore Programs",
    secondaryCta: null,
    primaryAction: () => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' }),
    secondaryAction: null
  },
  {
    id: 3,
    image: musicPhotoPath,
    title: "Arts & Music Programs",
    subtitle: "Nurturing creativity and self-expression through the arts",
    primaryCta: "Join Our Programs",
    secondaryCta: null,
    primaryAction: () => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' }),
    secondaryAction: null
  },
  {
    id: 4,
    image: stemPhotoPath,
    title: "Building Future Leaders",
    subtitle: "Empowering students to transform their communities",
    primaryCta: "See Our Impact",
    secondaryCta: null,
    primaryAction: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }),
    secondaryAction: null
  }
];

export default function HeroSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-advance slides
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section 
      id="home" 
      className="relative h-screen overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      data-testid="hero-slideshow"
    >
      {/* Slideshow Container */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`slide absolute inset-0 bg-cover bg-center bg-no-repeat ${
              index === currentSlide ? 'active' : ''
            }`}
            style={{
              backgroundImage: `linear-gradient(rgba(27, 79, 114, 0.4), rgba(27, 79, 114, 0.4)), url(${slide.image})`
            }}
            data-testid={`slide-${slide.id}`}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white max-w-4xl px-4">
                <h1 className="font-heading font-bold text-5xl md:text-7xl mb-6 animate-fade-in">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl mb-8 animate-slide-up">
                  {slide.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
                  <button 
                    onClick={slide.primaryAction}
                    className="btn-primary text-white px-8 py-4 rounded-full font-semibold text-lg"
                    data-testid={`button-${slide.primaryCta?.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {slide.primaryCta}
                  </button>
                  {slide.secondaryCta && (
                    <button 
                      onClick={slide.secondaryAction}
                      className="bg-white text-deep-blue px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
                      data-testid={`button-${slide.secondaryCta?.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {slide.secondaryCta}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Slideshow Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-white bg-opacity-100' 
                : 'bg-white bg-opacity-60 hover:bg-opacity-100'
            }`}
            data-testid={`slide-dot-${index}`}
          />
        ))}
      </div>
      
      {/* Navigation Arrows */}
      <button 
        onClick={previousSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-3xl hover:text-golden-yellow transition-colors"
        data-testid="button-previous-slide"
      >
        <ChevronLeft className="h-8 w-8" />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-3xl hover:text-golden-yellow transition-colors"
        data-testid="button-next-slide"
      >
        <ChevronRight className="h-8 w-8" />
      </button>
    </section>
  );
}
