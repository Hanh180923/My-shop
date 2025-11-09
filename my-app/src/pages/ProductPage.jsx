import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import { useApp } from "../context/AppContext";
import AIStyleModal from "../components/AIStyleModal";

export default function ProductPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => String(p.id) === String(id));
  const { addToCart } = useApp();
  const [openStylist, setOpenStylist] = useState(false);

  if (!product)
    return (
      <div className="mt-28 p-6 text-center text-gray-500 text-lg">
        Sản phẩm không tồn tại
      </div>
    );

  const discount = product.discount || 30;
  const originalPrice = Math.floor(product.price * (100 + discount) / 100);

  return (
    <div className="max-w-6xl mx-auto px-4 mt-28 grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Hình ảnh sản phẩm */}
      <div className="col-span-2">
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover rounded-lg"
          />
          <div className="absolute top-4 left-4 bg-red-500 text-white text-xs px-2 py-1 rounded">
            -{discount}%
          </div>
        </div>
      </div>

      {/* Thông tin sản phẩm */}
      <div className="p-4 bg-white rounded-lg shadow">
        <h2 className="text-2xl font-bold text-gray-800">{product.name}</h2>
        <div className="text-sm text-gray-500 mt-1">{product.category}</div>

        <div className="mt-3">
          <div className="text-pink-600 font-bold text-2xl">
            {product.price.toLocaleString()} ₫
          </div>
          <div className="text-sm text-gray-400 line-through">
            {originalPrice.toLocaleString()} ₫
          </div>
        </div>

        <div className="mt-4 text-gray-700 text-sm leading-relaxed">
          {product.desc}
        </div>

        {/* Nút thao tác */}
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => addToCart(product, 1)}
            className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
          >
            Thêm vào giỏ
          </button>
          <button
            onClick={() => setOpenStylist(true)}
            className="border px-4 py-2 rounded-lg hover:border-orange-500 transition"
          >
            🧠 Gợi ý phối đồ
          </button>
          <button className="border px-4 py-2 rounded-lg hover:border-pink-500 transition">
            Mua ngay
          </button>
        </div>

        {/* Phong cách phù hợp */}
        {product.styleTags?.length > 0 && (
          <div className="mt-6">
            <h4 className="font-semibold text-gray-800 mb-2">
              Phong cách phù hợp
            </h4>
            <div className="flex gap-2 flex-wrap">
              {product.styleTags.map((t) => (
                <span
                  key={t}
                  className="px-2 py-1 bg-gray-100 rounded text-sm text-gray-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal gợi ý phối đồ AI */}
      {openStylist && (
        <AIStyleModal
          product={product}
          onClose={() => setOpenStylist(false)}
        />
      )}
    </div>
  );
}
