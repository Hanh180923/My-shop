import React from "react";
import { Heart } from "lucide-react";

export default function ProductCard({ product, onOpenAIStyle }) {
  const discount = product.discount || 30;
  const originalPrice = Math.floor(product.price * (100 + discount) / 100);

  return (
    <div className="bg-white p-3 rounded-xl shadow hover:shadow-lg transition relative group">
      {/* Hình ảnh sản phẩm */}
      <div className="relative">
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-60 object-cover rounded-lg"
        />
        {/* Nhãn giảm giá */}
        <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
          -{discount}%
        </div>
        {/* Icon yêu thích */}
        <button className="absolute top-2 right-2 text-gray-300 hover:text-red-500">
          <Heart className="w-5 h-5" />
        </button>
      </div>

      {/* Thông tin sản phẩm */}
      <h3 className="text-sm font-medium mt-2 text-gray-800 line-clamp-2">{product.name}</h3>
      <div className="text-xs text-gray-500">{product.category}</div>

      {/* Giá */}
      <div className="mt-1">
        <p className="text-orange-500 font-bold text-base">
          {product.price.toLocaleString()}₫
        </p>
        <p className="text-xs text-gray-400 line-through">
          {originalPrice.toLocaleString()}₫
        </p>
      </div>

      {/* Nút gợi ý AI */}
      <button
        onClick={() => onOpenAIStyle(product)}
        className="mt-3 w-full bg-orange-500 text-white text-sm py-2 rounded-lg hover:bg-orange-600 transition font-medium"
      >
        Gợi ý phối đồ bằng AI ✨
      </button>
    </div>
  );
}
