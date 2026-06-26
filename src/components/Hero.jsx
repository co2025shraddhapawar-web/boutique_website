function Hero() {
  return (
    <section className="bg-[#F9F6F2] min-h-screen flex items-center px-6 md:px-16 py-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <p className="uppercase tracking-[6px] text-gray-500 text-sm">
            Luxury Boutique
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mt-6 leading-tight">
            Timeless
            <br />
            Fashion
          </h1>

          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            Discover elegant collections crafted for women who
            appreciate sophistication, style, and confidence.
          </p>

          {/* Shop Button */}
          <a href="#shop">
            <button className="mt-8 bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 hover:scale-105 transition duration-300">
              Shop Now
            </button>
          </a>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src="https://i.pinimg.com/736x/32/35/f5/3235f5ddfee31d2a74614ff6f57ad358.jpg"
            alt="Boutique Fashion"
            className="w-[320px] md:w-[420px] h-[500px] object-cover rounded-[30px] shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;