import React from "react";
import Banner from "../components/Banner";
import CategoryMenu from "../components/CategoryMenu";
import FlashSale from "../components/FlashSale";
import ProductGrid from "../components/ProductGrid";
import Footer from "../components/Footer";
import BrandSlider from "../components/BrandSlider";

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Banner chính + phụ */}
      <Banner />

      {/* Slider thương hiệu nổi bật */}
      <BrandSlider />

      {/* Danh mục sản phẩm & xu hướng */}
      <CategoryMenu />

      {/* Flash Sale */}
      <div className="max-w-7xl mx-auto px-4">
        <FlashSale />
      </div>

      {/* Lưới sản phẩm nổi bật */}
      <ProductGrid />

      {/* Footer */}
      <Footer />
    </div>
  );
}
