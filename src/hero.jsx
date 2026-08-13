function Hero() {
  return (
    <section
      id="home"
      className="bg-blue-600 text-white py-24"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h1 className="text-5xl font-bold mb-6">
          Welcome to My Website
        </h1>

        <p className="text-xl mb-8">
          A simple website built with React and Tailwind CSS.
        </p>

        <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
          Get Started
        </button>

      </div>
    </section>
  );
}

export default Hero;