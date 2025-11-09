import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const brands = [
  "/src/assets/brands/brand_1.png",
  "/src/assets/brands/brand_2.png",
  "/src/assets/brands/brand_3.png",
  "/src/assets/brands/brand_4.png",
  "/src/assets/brands/brand_5.png",
  "/src/assets/brands/brand_6.png",
];

export default function BrandSlider() {
  return (
    <div className="bg-white py-4 px-2 rounded-xl shadow-sm my-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4 px-4">Thương hiệu nổi bật</h2>
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 2000 }}
        loop
        slidesPerView={3}
        breakpoints={{
          640: { slidesPerView: 4 },
          768: { slidesPerView: 5 },
          1024: { slidesPerView: 6 },
        }}
        spaceBetween={20}
        className="px-4"
      >
        {brands.map((b, idx) => (
          <SwiperSlide key={idx}>
            <div className="flex justify-center items-center h-16 bg-gray-50 rounded-lg hover:shadow transition">
              <img src={b} alt={`brand ${idx}`} className="h-10 object-contain" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
