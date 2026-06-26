function Newsletter() {
  return (
    <section className="bg-black text-white py-20 px-8">

      <div className="max-w-3xl mx-auto text-center">

        <h2 className="text-5xl font-bold mb-6">
          Join Our Community
        </h2>

        <p className="text-gray-300 mb-8">
          Subscribe for exclusive offers and fashion updates.
        </p>

        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-5 py-4 rounded-full text-black"
          />

          <button className="bg-white text-black px-8 py-4 rounded-full">
            Subscribe
          </button>
        </div>

      </div>

    </section>
  );
}

export default Newsletter;