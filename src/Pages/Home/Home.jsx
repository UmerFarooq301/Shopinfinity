import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import HeroPentShirts from "../../assets/HeroPentShirts.webp";
import Watches from "../../assets/Watches.webp";
import ShalKamMen from "../../assets/ShalKam-Men.webp";
import BeautyParlor from "../../assets/Beauty&parlor.webp";
import ShalKamWomen from "../../assets/Shalkam-women.webp";
import Mobiles from "../../assets/Mobiles.webp";
import Laptops from "../../assets/Laptops.webp";
import Headphones from "../../assets/Headphones.webp";
import Smartwatches from "../../assets/Smartwatches.webp";
import MenShoes from "../../assets/Shoes.webp";
import Sports from "../../assets/Sports.webp";
import categories from "../../Pages/Categories/Categories";
import TrendingPicks from "./TrendingPicks/TrendingPicks";
import WhyShopinfinity from "./WhyShopfinity/WhyShopfinity";
import FlashSale from "./FlashSale/FlashSale";
import FeaturedBrands from "./FeaturedBrands/FeaturedBrands";
import Testimonials from "./CustomerStories/CustomerStories";
import ShoppingGuides from "./ShoppingGuides/ShoppingGuides";
import NewArrivalSec from "./NewArrivalSec/NewArrivalSec";
import BestSellers from "./BestSellers/BestSellers";

const imageSlides = [
  {
    url: HeroPentShirts,
    label: "Summer Sale 40% off - Shirts & Pants",
    type: "image",
    textColor: "text-black",
  },
  {
    url: Watches,
    label: "Summer Sale 30% off - Watches ",
    type: "image",
    textColor: "text-white",
  },
  {
    url: ShalKamMen,
    label: "Summer Sale 25% off - Men Shalwar Kameez",
    type: "image",
  },
  {
    url: BeautyParlor,
    label: "Sale 40% off - Women Fashion",
    type: "image",
    textColor: "text-white",
  },
  {
    url: ShalKamWomen,
    label: "Summer Sale 25% off - Women Shalwar Kameez",
    type: "image",
  },
  { url: Mobiles, label: "Mobiles", type: "image", textColor: "text-white" },
  { url: Laptops, label: "Laptops", type: "image", textColor: "text-white" },
  {
    url: Headphones,
    label: "Sale 40% off - Headphones & Airpods",
    type: "image",
    textColor: "text-white",
  },
  { url: Smartwatches, label: "Sale 35% - Smart Watches", type: "image" },
  {
    url: MenShoes,
    label: "Summer Sale 45% - Shoes",
    type: "image",
    textColor: "text-orange",
  },
  { url: Sports, label: "Summer Sale 45% - Sports", type: "image" },
];

function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const navigate = useNavigate();
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === imageSlides.length - 1 ? 0 : prev + 1
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = imageSlides[currentIndex];

  return (
    <>
      <section className="h-[500px] relative overflow-hidden bg-black flex items-center justify-center">
        {currentSlide.type === "image" && (
          <img
            src={currentSlide.url}
            alt="Slide"
            className="w-full h-full object-cover transition-opacity duration-700"
            style={{ objectPosition: "center" }}
          />
        )}

        <div className="absolute left-12 bottom-2 text-5xl">
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl font-bold text-center px-4 ${
              currentSlide.textColor || "text-white"
            }`}
          >
            {currentSlide.label}
          </h1>
        </div>
      </section>

      <TrendingPicks />
      <WhyShopinfinity />
      <FlashSale />
      <NewArrivalSec />
      <BestSellers />

      {/* Shopping Cards */}

      {/* <div className="bg-gray-50">
        <div className="ml-20"> 
        <h2
          id="trending-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 "
        >
          Categories
        </h2>
      </div>
      <div className="flex mt-5 justify-center md:flex md:justify-center lg:flex lg:justify-center">
        <div className="grid grid-cols-3 gap-6 md:grid md:grid-cols-4 md:gap-6 lg:grid lg:grid-cols-5 lg:gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => navigate(`/category/${category.slug}`)}
              className="relative w-72 h-72 p-4 bg-white shadow-lg rounded-lg overflow-hidden cursor-pointer 
                   transition-colors duration-150 ease-in-out hover:bg-slate-100"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-[80%] object-cover rounded-md 
                     transform transition-transform duration-100 ease-in-out hover:scale-105"
              />
              <div>
                <h3 className="text-xl font-semibold text-center mt-2">
                  {category.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div> */}


      {/* Shopping Cards */}
<div className="bg-gray-50 py-10">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Heading */}
    <h2
      id="trending-heading"
      className="text-2xl font-bold tracking-tight text-slate-900 mb-8 text-center md:text-left"
    >
      Categories
    </h2>

    {/* Responsive Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {categories.map((category) => (
        <div
          key={category.id}
          onClick={() => navigate(`/category/${category.slug}`)}
          className="group relative p-4 bg-white shadow-lg rounded-lg overflow-hidden cursor-pointer 
                     transition-colors duration-150 ease-in-out hover:bg-slate-100"
        >
          {/* Image */}
          <div className="aspect-square w-full overflow-hidden rounded-md">
            <img
              src={category.image}
              alt={category.name}
              className="h-full w-full object-cover transform transition-transform duration-200 ease-in-out group-hover:scale-105"
            />
          </div>

          {/* Title */}
          <h3 className="text-lg sm:text-xl font-semibold text-center mt-3">
            {category.name}
          </h3>
        </div>
      ))}
    </div>
  </div>
</div>


      <FeaturedBrands />
      <Testimonials />
      <ShoppingGuides />
      
    </>
  );
}
export default Home;
