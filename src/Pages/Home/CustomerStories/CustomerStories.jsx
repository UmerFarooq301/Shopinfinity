import React, { useState, useEffect, useCallback, useId } from "react";

export default function Testimonials() {
  const id = useId();

  const testimonials = [
    {
      name: "Ayesha Khan",
      role: "Verified Buyer",
      feedback:
        "Shopinfinity made my shopping so smooth! Fast delivery and excellent customer service. Highly recommended!",
      avatar: "https://randomuser.me/api/portraits/women/45.jpg",
    },
    {
      name: "Ali Raza",
      role: "Tech Enthusiast",
      feedback:
        "I bought my gadgets from here, and honestly, the quality is top-notch. The flash sale was a game-changer!",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Sara Ahmed",
      role: "Fashion Lover",
      feedback:
        "I love the trending picks section. It always feels personalized, and the products never disappoint.",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);
  
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, [nextTestimonial]);

  return (
    <section className="py-16 bg-gray-50" id="testimonials">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Section Heading */}
        <h2 className="text-3xl font-bold mb-4">What Our Customers Say</h2>
        <p className="text-gray-600 mb-12">
          Real experiences from real people who love Shopinfinity.
        </p>

        {/* Testimonial Card */}
        <div className="relative bg-white rounded-2xl shadow-lg p-10 max-w-2xl mx-auto transition-all duration-500">
          <img
            src={testimonials[activeIndex].avatar}
            alt={testimonials[activeIndex].name}
            className="w-20 h-20 rounded-full mx-auto border-4 border-indigo-500 shadow-md"
          />
          <p className="text-lg italic text-gray-700 mt-6 mb-4">
            "{testimonials[activeIndex].feedback}"
          </p>
          <h3 className="text-xl font-semibold">
            {testimonials[activeIndex].name}
          </h3>
          <p className="text-gray-500">{testimonials[activeIndex].role}</p>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center mt-8 space-x-3">
          {testimonials.map((_, index) => (
            <button
              key={`${id}-${index}`}
              onClick={() => setActiveIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                activeIndex === index ? "bg-indigo-600 w-6" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
