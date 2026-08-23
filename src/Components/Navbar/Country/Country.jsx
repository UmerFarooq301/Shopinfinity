import React, { useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import useCountryList from "./CountryList";

export default function Country() {
  const { countries, loading } = useCountryList();
  const [selectedCountry, setSelectedCountry] = useState("");

  return (
    <div className="relative w-44 ">
      {/* Location Icon */}
      <FaMapMarkerAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-100 text-lg pointer-events-none" />

      <select
        value={selectedCountry}
        onChange={(e) => setSelectedCountry(e.target.value)}
        className="bg-transparent text-white border border-white/30 rounded-lg w-full pl-9 pr-4 py-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-yellow-300 appearance-none"
      >
        <option value="" disabled>
          {loading ? "Loading..." : "Pakistan"}
        </option>
        {!loading &&
          countries.map((country, index) => (
            <option key={index} value={country} className="text-black">
              {country}
            </option>
          ))}
      </select>
    </div>
  );
}
