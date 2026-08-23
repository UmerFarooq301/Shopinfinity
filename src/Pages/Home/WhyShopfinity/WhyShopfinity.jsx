import { ShieldCheck, Truck, Headphones } from "lucide-react";

export default function WhyShopinfinity() {
  const features = [
    {
      icon: <ShieldCheck className="w-10 h-10 text-indigo-600" />,
      title: "Secure Payments",
      description: "Your transactions are encrypted and fully protected.",
    },
    {
      icon: <Truck className="w-10 h-10 text-indigo-600" />,
      title: "Fast Delivery",
      description: "Get your favorite products delivered within 2-3 days.",
    },
    {
      icon: <Headphones className="w-10 h-10 text-indigo-600" />,
      title: "24/7 Support",
      description: "Our support team is always ready to assist you.",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-800 mb-10">
          Why <span className="text-indigo-600">Shopinfinity?</span>
        </h2>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
