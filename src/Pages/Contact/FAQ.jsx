import React, { useState, useCallback } from "react";

const QNA = [
  {
    q: "How long does shipping take?",
    a: "Shipping is typically 3–7 business days depending on your location. You will receive tracking information once your order ships.",
  },
  {
    q: "What is your returns policy?",
    a: "We accept returns within 14 days of delivery for most items. Please keep items unused and in original packaging.",
  },
  {
    q: "Do you offer bulk/wholesale pricing?",
    a: "Yes — contact business@shopinfinity.example with your requirements and we will respond with a custom quote.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = useCallback((i) => setOpenIndex((prev) => (prev === i ? -1 : i)), []);

  return (
    <div className="space-y-3">
      {QNA.map((item, i) => (
        <div key={i} className="bg-white rounded-xl shadow border overflow-hidden">
          <button
            onClick={() => toggle(i)}
            className="w-full flex items-center justify-between px-4 py-3 text-left"
          >
            <div>
              <div className="font-semibold">{item.q}</div>
              {openIndex === i ? <div className="text-sm text-slate-500 mt-1">{item.a}</div> : null}
            </div>
            <div className="ml-4 text-slate-400">{openIndex === i ? "−" : "+"}</div>
          </button>
        </div>
      ))}
    </div>
  );
}
