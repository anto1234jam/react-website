function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">
          MyWebsite
        </h1>

        <div className="flex gap-6">
          <a href="#home" className="text-gray-700 hover:text-blue-600">
            Home
          </a>

          <a href="#about" className="text-gray-700 hover:text-blue-600">
            About
          </a>

          <a href="#services" className="text-gray-700 hover:text-blue-600">
            Services
          </a>

          <a href="#contact" className="text-gray-700 hover:text-blue-600">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;