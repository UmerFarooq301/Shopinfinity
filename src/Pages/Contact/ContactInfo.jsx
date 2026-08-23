import React from "react";

function InfoCard({ icon, title, children }) {
  return (
    <div className="bg-white rounded-2xl shadow p-4 flex gap-3 items-start">
      <div className="w-12 h-12 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">
        {icon}
      </div>
      <div>
        <h5 className="font-semibold">{title}</h5>
        <div className="text-sm text-slate-600 mt-1">{children}</div>
      </div>
    </div>
  );
}

export default function ContactInfo() {
  return (
    <div className="space-y-4">
      <InfoCard icon="📞" title="Call us">
        <div>+92 300 1234567</div>
        <div className="text-xs text-slate-400">Mon–Fri, 9:00–18:00</div>
      </InfoCard>

      <InfoCard icon="✉️" title="Email">
        <div>support@shopinfinity.example</div>
        <div className="text-xs text-slate-400">Typical reply within 24 hours</div>
      </InfoCard>

      <InfoCard icon="🏬" title="Visit our HQ">
        <div>Block 5, Karachi</div>
        <div className="text-xs text-slate-400">By appointment only</div>
      </InfoCard>

      <InfoCard icon="🤝" title="Partner with us">
        <div>business@shopinfinity.example</div>
        <div className="text-xs text-slate-400">For wholesale & bulk</div>
      </InfoCard>
    </div>
  );
}
