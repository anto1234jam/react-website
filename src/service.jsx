function Services() {
  const services = [
    {
      title: "Web Design",
      description: "Modern and responsive website designs."
    },
    {
      title: "React Development",
      description: "Fast and interactive websites using React."
    },
    {
      title: "Responsive Design",
      description: "Websites that work on mobile, tablet and desktop."
    }
  ];

  return (
    <section id="services" className="bg-gray-100 py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-12">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition"
            >
              <h3 className="text-xl font-bold text-blue-600 mb-4">
                {service.title}
              </h3>

              <p className="text-gray-600">
                {service.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;