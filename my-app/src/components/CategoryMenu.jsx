import React from "react";
import {
  Shirt,
  ShoppingBag,
  Heart,
  Zap,
  Star,
  Footprints,
  Gem,
  Briefcase,
  TrendingUp,
} from "lucide-react";

const categories = [
  { id: 1, name: "Áo", icon: Shirt, color: "text-blue-500", bg: "bg-blue-50" },
  { id: 2, name: "Quần", icon: Briefcase, color: "text-orange-500", bg: "bg-orange-50" },
  { id: 3, name: "Váy", icon: Gem, color: "text-pink-500", bg: "bg-pink-50" },
  { id: 4, name: "Giày", icon: Footprints, color: "text-green-500", bg: "bg-green-50" },
  { id: 5, name: "Túi", icon: ShoppingBag, color: "text-yellow-500", bg: "bg-yellow-50" },
  { id: 6, name: "Phụ kiện", icon: Star, color: "text-purple-500", bg: "bg-purple-50" },
];

const trendings = [
  { id: 7, name: "🔥 Xu hướng HOT", icon: TrendingUp, color: "text-red-600", bg: "bg-red-50" },
  { id: 8, name: "💃 Gợi ý Outfit AI", icon: Heart, color: "text-pink-600", bg: "bg-pink-50" },
];

export default function CategoryMenu() {
  return (
    <div className="max-w-7xl mx-auto px-4 mt-10">
      <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
        {/* Tiêu đề */}
        <h2 className="text-xl md:text-2xl font-extrabold mb-6 text-gray-800 flex items-center gap-2">
          🛍 <span>Danh mục & Phong cách nổi bật</span>
        </h2>

        {/* Danh mục sản phẩm */}
        <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-9 gap-4 mb-5">
          {categories.map((c) => (
            <div
              key={c.id}
              className={`group flex flex-col items-center justify-center p-3 md:p-4 rounded-xl cursor-pointer border hover:shadow-md hover:-translate-y-1 transition-all duration-300 ${c.bg}`}
            >
              <c.icon
                className={`w-7 h-7 md:w-8 md:h-8 mb-2 ${c.color} group-hover:scale-125 transition-transform duration-300`}
              />
              <span className="text-xs md:text-sm font-medium text-gray-700 group-hover:text-orange-600 text-center">
                {c.name}
              </span>
            </div>
          ))}
        </div>

        {/* Xu hướng nổi bật */}
        <div className="mt-6 border-t pt-5">
          <h3 className="text-base md:text-lg font-semibold mb-3 text-gray-700 flex items-center gap-2">
            <Zap className="w-5 h-5 text-orange-500" /> Xu hướng & Phong cách AI
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {trendings.map((t) => (
              <div
                key={t.id}
                className={`group flex flex-col items-center justify-center p-3 md:p-4 rounded-xl cursor-pointer border hover:shadow-md hover:-translate-y-1 transition-all duration-300 ${t.bg}`}
              >
                <t.icon
                  className={`w-7 h-7 md:w-8 md:h-8 mb-2 ${t.color} group-hover:scale-125 transition-transform duration-300`}
                />
                <span className="text-xs md:text-sm font-bold text-gray-800 group-hover:text-red-600 text-center">
                  {t.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
