export default function Statistics() {
  return (
    <section className="py-16 bg-deep-blue text-white" data-testid="statistics-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="animate-counter" data-testid="stat-pass-rate">
            <div className="text-6xl font-bold text-golden-yellow mb-4">100%</div>
            <h3 className="text-2xl font-heading font-semibold mb-2">Pass Rate</h3>
            <p className="text-gray-300">Our students achieve excellence in their studies</p>
          </div>
          <div className="animate-counter" data-testid="stat-growth">
            <div className="text-6xl font-bold text-golden-yellow mb-4">300%</div>
            <h3 className="text-2xl font-heading font-semibold mb-2">Year on Year Growth</h3>
            <p className="text-gray-300">Expanding our impact in the community</p>
          </div>
          <div className="animate-counter" data-testid="stat-subjects">
            <div className="text-6xl font-bold text-golden-yellow mb-4">70</div>
            <h3 className="text-2xl font-heading font-semibold mb-2">Subjects Available</h3>
            <p className="text-gray-300">Comprehensive curriculum for senior school</p>
          </div>
        </div>
      </div>
    </section>
  );
}
