import React, { useState } from "react";
import ProductCard from "./ProductCard";
import AIStyleModal from "./AIStyleModal";
import { PRODUCTS } from "../data/products";

export default function ProductGrid() {
  const items = PRODUCTS.slice(0, 48);
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="max-w-7xl mx-auto px-4 mt-10">
      {/* Tiêu đề */}
      <h2 className="text-xl md:text-2xl font-bold mb-6 text-gray-800">
        🌟 Sản phẩm nổi bật
      </h2>

      {/* Lưới sản phẩm */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {items.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onOpenAIStyle={(product) => setSelectedProduct(product)}
          />
        ))}
      </div>

      {/* Modal gợi ý phối đồ AI */}
      <AIStyleModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
