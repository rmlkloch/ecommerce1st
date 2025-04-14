"use client";
import React from "react";
import Accordion from "@/components/Accordion";
import Modal from "@/components/Modal";

const categories = [
  { name: "Electronics", image: "/images/category1.jpg" },
  { name: "Clothing", image: "/images/category2.jpg" },
  { name: "Home Goods", image: "/images/category3.jpg" },
];

const products = [
  { name: "Smartphone", image: "/images/product1.jpg", price: "$899" },
  { name: "Wireless Headphones", image: "/images/product2.jpg", price: "$35.68" },
  { name: "Smart Watch", image: "/images/product3.jpg", price: "$299.99" },
];

const deals = [
  { name: "Iphone", image: "/images/deal1.jpg", originalPrice: "$999", discountPrice: "$799" },
  { name: "Headphones", image: "/images/deal2.jpg", originalPrice: "$199", discountPrice: "$149" },
  { name: "Smartwatch", image: "/images/deal3.jpg", originalPrice: "$299", discountPrice: "$199" },
];

export default function Home() {
  return (
    <div>
      {/* Header */}
      <header className="bg-zinc-950 text-white p-4 border-b-2 border-gray-600">
  <div className="container mx-auto flex justify-between items-center">
    {/* Logo Image */}
    <div className="flex items-center space-x-2">
      <img src="/images/logo.png" alt="Pickza Logo" className="w-10 h-10 object-cover" />
      <div className="text-xl font-bold">Pickza</div>
    </div>
    <nav>
      <ul className="flex space-x-4">
        <li><a href="#" className="hover:underline">Home</a></li>
        <li><a href="#" className="hover:underline">Shop</a></li>
        <li><a href="#" className="hover:underline">About</a></li>
        <li><a href="#" className="hover:underline">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>


      <main className="relative flex flex-col items-center bg-gray-900">
        {/* Accordion (Ensure it's above the background but below Hero) */}
        <div className="relative z-10 w-full">
          <Accordion />
        </div>

        {/* Hero Section (Box only around text, not covering the whole accordion) */}
        <section className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
          <div className="bg-zinc-900 bg-opacity-90 text-white text-center px-6 py-4 rounded-lg shadow-lg">
            <h1 className="text-3xl font-bold mb-2">Unlock the Best Deals with Pickza</h1>
            <p className="text-lg mb-4">Find amazing products at unbeatable prices!</p>
            <a href="#" className="bg-gradient-to-r from-gray-200 to-slate-300 text-gray-700 px-4 py-2 rounded-md text-lg font-semibold hover:scale-105 hover:shadow-md transition">
              Shop Now
            </a>
          </div>
        </section>
      </main>




      {/* Product Categories */}
      <section className="py-16 bg-gray-700 text-center text-white">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6">Browse by Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4 sm:px-8">
          {categories.map((category, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold mb-4 text-zinc-800">{category.name}</h3>
              <img src={category.image} alt={category.name} className="w-full h-48 object-cover rounded-lg mb-4" />
              <a href="#" className="bg-zinc-700 text-white px-4 py-2 rounded-md hover:bg-zinc-950 transition">
                Explore
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-100 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-800">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4 sm:px-8">
          {products.map((product, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-lg mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-700">{product.name}</h3>
              <p className="text-gray-600 mb-4">{product.price}</p>
              <a href="#" className="bg-slate-600 text-white px-4 py-2 rounded-md hover:bg-zinc-950 transition">
                Buy Now
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Deals Section */}
      <section className="py-16 bg-gray-700 text-white text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6">🔥 Latest Deals</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4 sm:px-8">
          {deals.map((deal, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold mb-4 text-gray-700">{deal.name}</h3>
              <img src={deal.image} alt={deal.name} className="w-full h-48 object-cover rounded-lg mb-4" />
              <p className="text-gray-500"><s>{deal.originalPrice}</s> <span className="text-red-500 font-bold">{deal.discountPrice}</span></p>
              <a href="#" className="block mt-4 text-white bg-slate-600 px-4 py-2 rounded-md hover:bg-zinc-950 transition">
                Buy Now
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-200 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-800">What Our Customers Say</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4 sm:px-8">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <p className="text-lg text-gray-600 mb-4">"I love shopping here! The quality is top-notch, and the prices are unbeatable!"</p>
            <h3 className="font-semibold text-gray-700">Jane Doe</h3>
            <p className="text-sm text-gray-500">Verified Buyer</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <p className="text-lg text-gray-600 mb-4">"Excellent customer service. My order arrived on time, and everything was perfect!"</p>
            <h3 className="font-semibold text-gray-700">John Smith</h3>
            <p className="text-sm text-gray-500">Verified Buyer</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <p className="text-lg text-gray-600 mb-4">"The best online shopping experience I’ve ever had! Will definitely be back for more."</p>
            <h3 className="font-semibold text-gray-700">Sarah Lee</h3>
            <p className="text-sm text-gray-500">Verified Buyer</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4 text-center">
        <p>&copy; 2025 E-Commerce. All Rights Reserved.</p>
        <div className="space-x-4">
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Privacy Policy</a>
        </div>
      </footer>
    </div>
  );
}
