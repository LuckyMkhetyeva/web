export default function VideoSection() {
  return (
    <section id="programs" className="py-20 bg-white" data-testid="video-section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-charcoal mb-6">See Our Impact</h2>
          <div className="w-24 h-1 bg-golden-yellow mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Watch how Nguzo Saba Institute is transforming lives and building community leaders through innovative education.
          </p>
        </div>
        
        <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-xl shadow-2xl">
          <iframe 
            src="https://www.youtube.com/embed/tfbvdu4fi0k" 
            title="Nguzo Saba Institute and New City Networks"
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full"
            data-testid="youtube-video"
          />
        </div>
      </div>
    </section>
  );
}
