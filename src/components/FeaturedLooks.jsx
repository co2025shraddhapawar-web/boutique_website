function FeaturedLooks() {
  return (
    <section className="py-20 px-8 md:px-16">

      <h2 className="text-5xl text-center font-bold mb-12">
        Featured Looks
      </h2>

      <div className="grid md:grid-cols-2 gap-10">

        <div>
          <img
            src="https://i.pinimg.com/736x/68/a3/0b/68a30b7a039d707800570f3a9ceb2f2f.jpg"
            alt="Summer Collection"
            className="rounded-3xl w-full h-[500px] object-contain bg-gray-100 p-3"
          />

          <h3 className="text-2xl font-semibold mt-5">
            Summer Collection
          </h3>
        </div>

        <div>
          <img
            src="https://i.pinimg.com/736x/0a/ae/2d/0aae2d6f89571dcaac886d3d5273eeb0.jpg"
            alt="Evening Collection"
            className="rounded-3xl w-full h-[500px] object-contain bg-gray-100 p-3"
          />

          <h3 className="text-2xl font-semibold mt-5">
            Evening Elegance
          </h3>
        </div>

      </div>
    </section>
  );
}

export default FeaturedLooks;