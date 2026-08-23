import React, { useState, useMemo, useCallback } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";

const BLOGS = [
  {
    id: 1,
    title: "Top 10 Men’s Traditional Wear Styles",
    category: "Men's Traditional Wear",
    excerpt:
      "Explore the most popular traditional outfits that blend culture with modern style.",
    image: "https://placehold.co/600x400?text=Men+Wear",
  },
  {
    id: 2,
    title: "Casual & Western Wear Picks 2025",
    category: "Casual & Western Wear",
    excerpt: "Best western wear trends for modern fashion lovers.",
    image: "https://placehold.co/600x400?text=Western+Wear",
  },
  {
    id: 3,
    title: "Women’s Clothing Trends 2025",
    category: "Women’s Clothing",
    excerpt:
      "Stay updated with the latest styles, fabrics, and fashion must-haves for women.",
    image: "https://placehold.co/600x400?text=Women+Clothing",
  },
  {
    id: 4,
    title: "Best Footwear Styles of the Year",
    category: "Footwear",
    excerpt: "Shoes, sneakers, sandals – what’s trending right now.",
    image: "https://placehold.co/600x400?text=Footwear",
  },
  {
    id: 5,
    title: "Top Watches & Accessories for 2025",
    category: "Watches & Accessories",
    excerpt: "Complete your style with the latest watches & accessories.",
    image: "https://placehold.co/600x400?text=Accessories",
  },
  {
    id: 6,
    title: "Best Gadgets You Need This Year",
    category: "Electronics & Gadgets",
    excerpt: "Discover the latest gadgets that make life smarter and easier.",
    image: "https://placehold.co/600x400?text=Electronics",
  },
  {
    id: 7,
    title: "Healthy Lifestyle with Sports & Fitness",
    category: "Sports & Fitness",
    excerpt: "Simple fitness gear and routines to stay active and healthy.",
    image: "https://placehold.co/600x400?text=Fitness",
  },
  {
    id: 8,
    title: "Everyday Groceries & Essentials Guide",
    category: "Groceries & Essentials",
    excerpt: "Save money and time while shopping for groceries.",
    image: "https://placehold.co/600x400?text=Groceries",
  },
  {
    id: 9,
    title: "Top Toys for Kids in 2025",
    category: "Kid & Toys",
    excerpt: "Safe, fun, and educational toys your kids will love.",
    image: "https://placehold.co/600x400?text=Toys",
  },
  {
    id: 10,
    title: "Pet Care & Supplies Must Haves",
    category: "Pet Care & Supplies",
    excerpt: "Everything your furry friends need for a happy life.",
    image: "https://placehold.co/600x400?text=Pet+Care",
  },
];

const CATEGORIES = [
  "All",
  "Men's Traditional Wear",
  "Casual & Western Wear",
  "Women’s Clothing",
  "Footwear",
  "Watches & Accessories",
  "Electronics & Gadgets",
  "Sports & Fitness",
  "Groceries & Essentials",
  "Kid & Toys",
  "Pet Care & Supplies",
];

export default function BlogGuides() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(0);

  const blogsPerPage = 3;
  
  const filteredBlogs = useMemo(() => {
    if (selectedCategory === "All") return BLOGS;
    return BLOGS.filter((blog) => blog.category === selectedCategory);
  }, [selectedCategory]);

  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);

  const visibleBlogs = useMemo(() => {
    const start = currentPage * blogsPerPage;
    return filteredBlogs.slice(start, start + blogsPerPage);
  }, [filteredBlogs, currentPage]);

  const handleCategoryClick = useCallback((category) => {
    setSelectedCategory(category);
    setCurrentPage(0);
  }, []);

  const goToPage = (pageIndex) => {
    if (pageIndex >= 0 && pageIndex < totalPages) {
      setCurrentPage(pageIndex);
    }
  };

  return (
    <section className="py-12 bg-gray-50" id="blog-guides">
      <div className="max-w-7xl mx-auto px-4 text-center">
        {/* Heading */}
        <h2 className="text-3xl font-bold mb-6">Blog & Shopping Guides</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Read our shopping guides and expert blogs to make smarter decisions
          while shopping online.
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition 
                ${
                  selectedCategory === category
                    ? "bg-black text-white"
                    : "bg-white border text-gray-700 hover:bg-gray-100"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blogs Slider */}
        <div className="relative">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {visibleBlogs.map((blog) => (
              <article
                key={blog.id}
                className="bg-white shadow-md rounded-2xl overflow-hidden transition hover:shadow-lg"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5 text-left">
                  <span className="text-xs font-semibold text-blue-600 uppercase">
                    {blog.category}
                  </span>
                  <h3 className="text-lg font-bold mt-2">{blog.title}</h3>
                  <p className="text-sm text-gray-600 mt-2">{blog.excerpt}</p>
                  <button className="mt-4 text-blue-600 hover:underline text-sm font-medium">
                    Read More →
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-3 mt-8">
              {/* Prev Button */}
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 0}
                className={`px-3 py-1 rounded-full text-2xl font-medium transition 
                  ${
                    currentPage === 0
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-black text-white hover:bg-gray-800"
                  }`}
              >
                <IoIosArrowBack />
              </button>

              {/* Page Dots */}
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToPage(idx)}
                  className={`w-3 h-3 rounded-full transition 
                    ${
                      currentPage === idx
                        ? "bg-black"
                        : "bg-gray-300 hover:bg-gray-500"
                    }`}
                />
              ))}

              {/* Next Button */}
              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages - 1}
                className={`px-3 py-1 rounded-full text-2xl font-medium transition 
                  ${
                    currentPage === totalPages - 1
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-black text-white hover:bg-gray-800"
                  }`}
              >
                <IoIosArrowForward />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
