function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Contact Us
          </h2>

          <p className="text-gray-600">
            Have a question? Feel free to get in touch with us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div className="bg-blue-600 text-white rounded-xl p-8">

            <h3 className="text-2xl font-bold mb-6">
              Get In Touch
            </h3>

            <p className="text-blue-100 mb-8">
              We would love to hear from you. Send us a message
              and we will get back to you soon.
            </p>

            <div className="space-y-5">

              <div>
                <h4 className="font-semibold">
                  📍 Address
                </h4>
                <p className="text-blue-100">
                  Kaniya kumari, Tamil Nadu, India
                </p>
              </div>

              <div>
                <h4 className="font-semibold">
                  📧 Email
                </h4>
                <p className="text-blue-100">
                  jamilananto@gmail.com
                </p>
              </div>

              <div>
                <h4 className="font-semibold">
                  📞 Phone
                </h4>
                <p className="text-blue-100">
                  +91 95669 21373
                </p>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <form className="bg-gray-50 p-8 rounded-xl shadow-md">

            <div className="mb-5">
              <label className="block text-gray-700 font-semibold mb-2">
                Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-5">
              <label className="block text-gray-700 font-semibold mb-2">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-5">
              <label className="block text-gray-700 font-semibold mb-2">
                Subject
              </label>

              <input
                type="text"
                placeholder="Enter subject"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-5">
              <label className="block text-gray-700 font-semibold mb-2">
                Message
              </label>

              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Send Message
            </button>

          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;