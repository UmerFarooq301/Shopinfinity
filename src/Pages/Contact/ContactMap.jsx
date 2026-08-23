// import React, { useEffect, useRef } from "react";
// import mapboxgl from "mapbox-gl";

// export default function ContactMap() {
//   const mapContainer = useRef(null);

//   useEffect(() => {
//     const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_KEY;
//     if (!MAPBOX_TOKEN) {
//       console.error("Mapbox token missing");
//       return;
//     }

//     mapboxgl.accessToken = MAPBOX_TOKEN;
//     const map = new mapboxgl.Map({
//       container: mapContainer.current,
//       style: "mapbox://styles/mapbox/streets-v11",
//       center: [74.3587, 31.5204],
//       zoom: 12,
//     });

//     new mapboxgl.Marker()
//       .setLngLat([74.3587, 31.5204])
//       .setPopup(new mapboxgl.Popup().setHTML("<b>ShopInfinity HQ</b>"))
//       .addTo(map);

//     return () => map.remove();
//   }, []);

//   return <div ref={mapContainer} className="w-full h-64 rounded-lg shadow" />;
// }



import React, { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css"; // required for map styling

export default function ContactMap() {
  const mapContainer = useRef(null);

  useEffect(() => {
    const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_KEY;
    if (!MAPBOX_TOKEN) {
      console.error("❌ Mapbox token missing. Please add VITE_MAPBOX_KEY to your .env");
      return;
    }

    mapboxgl.accessToken = MAPBOX_TOKEN;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v11",
      center: [74.3587, 31.5204], // Lahore coords
      zoom: 12,
    });

    new mapboxgl.Marker()
      .setLngLat([74.3587, 31.5204])
      .setPopup(new mapboxgl.Popup().setHTML("<b>ShopInfinity HQ</b>"))
      .addTo(map);

    return () => map.remove();
  }, []);

  return <div ref={mapContainer} className="w-full h-64 rounded-lg shadow" />;
}
