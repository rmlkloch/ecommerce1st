"use client";  // ✅ Required for Next.js App Router

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";  // ✅ Make sure Swiper is installed
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

const Carousel = () => {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
    >
      <SwiperSlide>
        <img src="/images/image1.jpg" alt="Slide 1" />
      </SwiperSlide>
      <SwiperSlide>
        <img src="/images/image2.jpg" alt="Slide 2" />
      </SwiperSlide>
    </Swiper>
  );
};

export default Carousel;
