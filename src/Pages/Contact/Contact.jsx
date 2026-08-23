import React, { useState } from "react";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";
import FAQ from "./FAQ";
import ContactMap from "./ContactMap";

export default function ContactPage() {
  const [banner, setBanner] = useState(null);

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      {/* Success/Error banner */}
      {banner && (
        <div className="bg-green-600 text-white text-center py-3 font-medium flex justify-between items-center px-4">
          <span>{banner}</span>
          <button
            onClick={() => setBanner(null)}
            className="text-white font-bold px-2"
          >
            ✕
          </button>
        </div>
      )}

      {/* Hero */}
      <header className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8 items-center">
          <div className="flex-1">
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              Get in touch with ShopInfinity
            </h1>
            <p className="mt-3 text-indigo-100/90 max-w-2xl">
              Questions about orders, partners, or partnership opportunities?
              Our team is here to help — fast and friendly.
            </p>

            <div className="mt-6 flex gap-3">
              <a
                href="#contact-form"
                className="bg-white text-indigo-700 px-4 py-2 rounded-full font-semibold shadow hover:shadow-lg transition"
              >
                Contact Us
              </a>
              <a
                href="#faq"
                className="bg-white/20 text-white px-4 py-2 rounded-full font-semibold hover:bg-white/30 transition"
              >
                Help & FAQ
              </a>
            </div>
          </div>

          <div className="w-full lg:w-96">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
              <h3 className="text-sm font-semibold">Quick links</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>Track Order</li>
                <li>Returns & Refunds</li>
                <li>Business Inquiries</li>
              </ul>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-8 grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-2" id="contact-form">
          <ContactForm setBanner={setBanner} />
        </div>

        <aside className="space-y-6">
          <ContactInfo />
          <div className="bg-white rounded-2xl shadow p-4">
            <h4 className="font-semibold mb-3">Our location</h4>
            <div className="h-48 rounded overflow-hidden ring-1 ring-slate-100">
              <ContactMap />
            </div>
          </div>
        </aside>
      </section>

      {/* FAQ */}
      <section
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20"
        id="faq"
      >
        <h2 className="text-2xl font-bold mb-4">Frequently asked questions</h2>
        <FAQ />
      </section>
    </main>
  );
}
