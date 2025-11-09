import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const mainBanners = [
  { img: "https://picsum.photos/id/1011/800/400", text: "Xu hướng mùa đông 2025 ❄️" },
  { img: "https://picsum.photos/id/1025/800/400", text: "Phong cách retro trở lại 🧥" },
];

const sideBanners = [
  { img: "https://picsum.photos/id/1035/400/195", link: "#" },
  { img: "https://picsum.photos/id/1045/400/195", link: "#" },
];

export default function ShopeeStyleBanner() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
      {/* Banner chính bên trái */}
      <div className="md:col-span-2 rounded-xl overflow-hidden">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 3000 }}
          loop
          pagination={{ clickable: true }}
          className="rounded-xl"
        >
          {mainBanners.map((b, i) => (
            <SwiperSlide key={i}>
              <div className="relative">
                <img src={b.img} alt={b.text} className="w-full h-64 object-cover md:h-80" />
                <div className="absolute inset-0 bg-black/30 flex items-end p-4">
                  <h2 className="text-white text-lg md:text-2xl font-bold drop-shadow">{b.text}</h2>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* 2 banner phụ bên phải */}
      <div className="flex flex-col gap-4">
        {sideBanners.map((b, i) => (
          <a key={i} href={b.link} className="block rounded-xl overflow-hidden shadow hover:shadow-lg transition">
            <img src={b.img} alt={`Banner phụ ${i + 1}`} className="w-full h-[195px] object-cover" />
          </a>
        ))}
      </div>
    </div>
  );
}
