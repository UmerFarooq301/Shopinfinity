import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
  useId,
} from "react";
import { motion } from "framer-motion";

const About = () => {
  const contactRef = useRef(null);
  const [highlight, setHighlight] = useState(0);
  const sectionId = useId();

  useEffect(() => {
    const interval = setInterval(() => {
      setHighlight((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const coreValues = useMemo(
    () => [
      {
        id: 1,
        title: "Customer First",
        desc: "We put our customers at the center of everything we do.",
      },
      {
        id: 2,
        title: "Innovation",
        desc: "We thrive on creativity and innovation to deliver excellence.",
      },
      {
        id: 3,
        title: "Trust",
        desc: "Building long-term trust with transparency and integrity.",
      },
    ],
    []
  );

  const scrollToContact = useCallback(() => {
    contactRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="bg-gray-50 text-slate-800">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex flex-col items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
        <motion.h1
          className="text-4xl md:text-6xl font-bold mb-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          About ShopInfinity
        </motion.h1>
        <p className="text-lg md:text-xl max-w-2xl text-center">
          Redefining online shopping with trust, innovation, and customer care.
        </p>
        <button
          onClick={scrollToContact}
          className="mt-6 px-6 py-3 bg-white text-indigo-600 font-semibold rounded-full shadow-md hover:shadow-lg hover:scale-105 transition"
        >
          Contact Us
        </button>
      </section>

      {/* Who We Are */}
      <section className="max-w-7xl mx-auto py-16 px-6 md:px-12 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
          <p className="text-lg leading-relaxed">
            ShopInfinity isn’t just another ecommerce store. We’re a passionate
            team of dreamers and builders dedicated to making shopping smarter,
            simpler, and more meaningful.
            <br />
            Our mission is to connect people with products they love — while
            ensuring every click brings joy.
          </p>
        </div>
        <motion.img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
          alt="Our Team"
          className="rounded-2xl shadow-lg"
          whileHover={{ scale: 1.05 }}
        />
      </section>

      {/* Core Values */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10">Our Core Values</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {coreValues.map((value, idx) => (
              <motion.div
                key={value.id}
                className={`p-6 rounded-xl shadow-md transition ${
                  highlight === idx ? "bg-indigo-100" : "bg-gray-50"
                }`}
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-slate-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="max-w-5xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Our Journey</h2>
        <div className="relative border-l-4 border-indigo-500 space-y-10">
          {[
            {
              year: "2021",
              text: "Started with a vision to change ecommerce.",
            },
            {
              year: "2022",
              text: "Reached 10,000+ happy customers worldwide.",
            },
            {
              year: "2023",
              text: "Expanded categories & launched ShopInfinity app.",
            },
            {
              year: "2024",
              text: "Building the future of personalized shopping.",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              className="ml-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="absolute -left-4 w-8 h-8 rounded-full bg-indigo-500 border-4 border-white"></div>
              <h3 className="text-xl font-semibold">{item.year}</h3>
              <p className="text-slate-600">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Why Choose ShopInfinity?</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {["Fast Delivery", "24/7 Support", "Best Deals"].map(
              (point, idx) => (
                <motion.div
                  key={`${sectionId}-${idx}`}
                  className="bg-white p-6 rounded-xl shadow hover:shadow-lg"
                  whileHover={{ scale: 1.05 }}
                >
                  <h3 className="text-xl font-semibold">{point}</h3>
                </motion.div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section
        ref={contactRef}
        className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center"
      >
        <h2 className="text-3xl font-bold mb-6">Let’s Talk</h2>
        <p className="max-w-xl mx-auto mb-6">
          Have questions or feedback? We’d love to hear from you. Reach out
          anytime and let’s make shopping better, together.
        </p>
        <a
          href="mailto:umerfarooq6981@gmail.com"
          className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-full shadow-md hover:shadow-lg hover:scale-105 transition"
        >
          Email Us
        </a>
      </section>
    </div>
  );
};

export default About;
