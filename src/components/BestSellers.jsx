function BestSellers() {
  const products = [
    {
      image:
        "https://i.pinimg.com/736x/8a/9c/10/8a9c1016ed6b89058a77e1baf1e9bdcf.jpg",
      name: "Elegant Dress",
      price: "$89",
    },
    {
      image:
        "https://i.pinimg.com/736x/f1/f5/8b/f1f58bafa2a45e7d1b936ddda9ec982c.jpg",
      name: "Luxury Handbag",
      price: "$129",
    },
    {
      image:
        "https://i.pinimg.com/736x/62/9e/f4/629ef4e270a81fbfa4652ccb1f96cfb4.jpg",
      name: "Jewellery & Heels",
      price: "$79",
    },
  ];

  return (
    <section className="py-20 px-8 md:px-16">

      <h2 className="text-5xl font-bold text-center mb-12">
        Best Sellers
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {products.map((product, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl overflow-hidden shadow-lg"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[400px] object-contain bg-white p-4"
            />

            <div className="p-6">
              <h3 className="text-xl font-semibold">
                {product.name}
              </h3>

              <p className="mt-2 text-gray-500">
                {product.price}
              </p>
            </div>
          </div>
        ))}

      </div>

    </section>
  );
}

export default BestSellers;