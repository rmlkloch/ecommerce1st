"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const images = [
  { src: "/images/category1.jpg", title: "Gaming", link: "/nature" },
  { src: "/images/category2.jpg", title: "Fashion", link: "/mountains" },
  { src: "/images/headset.jpg", title: "Headset", link: "/nature" },
  { src: "/images/product1.jpg", title: "Phones", link: "/desert" },
  { src: "/images/category3.jpg", title: "Home", link: "/ocean" },
  { src: "/images/Travel.jpg", title: "Travel", link: "/ocean" },
  { src: "/images/Jewelry.jpg", title: "Jewelry", link: "/ocean" },
  { src: "/images/Drones.jpg", title: "Drones", link: "/ocean" },
  { src: "/images/Makeup.jpg", title: "Makeup", link: "/mountains" },
  { src: "/images/Pet.jpg", title: "Pet", link: "/ocean" },
];

export default function ImageAccordion() {
  const [active, setActive] = useState(null);

  return (
    <div className="flex h-[500px] w-full overflow-hidden">
      {images.map((img, index) => (
        <motion.div
          key={index}
          className="relative flex-1 cursor-pointer transition-all duration-500"
          animate={{ flex: active === index ? 3 : 1 }}
          onMouseEnter={() => setActive(index)}
          onMouseLeave={() => setActive(null)}
        >
          <a href={img.link} className="absolute inset-0">
            <img
              src={img.src}
              alt={img.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: active === index ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-lg font-semibold"
              style={{
                textShadow: "6px 6px 8px rgba(0, 0, 0, 0.7)",
              }}
            >
              {img.title}
            </motion.div>
          </a>
        </motion.div>
      ))}
    </div>
  );
}
