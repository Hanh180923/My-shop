import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { PRODUCTS } from "../data/products";

function Countdown({ until }) {
  const [t, setT] = useState({});
  useEffect(() => {
    const id = setInterval(() => {
      const diff = Math.max(0, Math.floor((until - Date.now()) / 1000));
      const hh = Math.floor(diff / 3600);
      const mm = Math.floor((diff % 3600) / 60);
      const ss = diff % 60;
      setT({ hh, mm, ss });
    }, 1000);
    return () => clearInterval(id);
  }, [until]);

  return (
    <div className="text-sm font-semibold text-red-600 bg-red-100 px-2 py-1 rounded">
      {String(t.hh || 0).padStart(2, "0")}:
      {String(t.mm || 0).padStart(2, "0")}:
      {String(t.ss || 0).padStart(2, "0")}
    </div>
  );
}

export default function FlashSale() {
  const flash = PRODUCTS.slice(0, 12);
  const nextHour = new Date();
  nextHour.setMinutes(0, 0, 0);
  nextHour.setHours(nextHour.getHours() + 1);

  return (
    <div className="max-w-7xl mx-auto px-4 mt-8 bg-white p-6 rounded-xl shadow-md border border-red-100">
      {/* Tiêu đề */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="bg-red-500 text-white px-3 py-1 rounded font-bold text-sm">
            ⚡ FLASH SALE
          </div>
          <div className="text-sm text-gray-600">Số lượng có hạn</div>
        </div>
        <Countdown until={nextHour.getTime()} />
      </div>

      {/* Slider sản phẩm */}
      <Swiper
        spaceBetween={12}
        slidesPerView={2}
        breakpoints={{
          640: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 6 },
        }}
      >
        {flash.map((p) => (
          <SwiperSlide key={p.id}>
            <div className="p-2 border rounded-lg hover:shadow-md transition">
              <div className="relative">
                <img
                  src={p.image}
                  className="w-full h-28 object-cover rounded"
                  alt={p.name}
                />
                {/* Nhãn giảm giá */}
                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                  -{p.discount || 30}%
                </div>
              </div>
              <div className="mt-2 text-sm font-medium text-gray-800 line-clamp-2">
                {p.name}
              </div>
              <div className="text-xs text-gray-500">{p.category}</div>
              <div className="font-bold text-red-600 mt-1">
                {p.price.toLocaleString()} ₫
              </div>
              <button className="mt-2 w-full bg-orange-500 text-white text-xs py-1 rounded hover:bg-orange-600 transition">
                Mua ngay
              </button>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
