import React from "react";
import { ShoppingCart, Bell, HelpCircle, User } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-orange-500">TrendZ</div>

        {/* Thanh tìm kiếm */}
        <div className="flex-1 mx-6">
          <input
            type="text"
            placeholder="Tìm sản phẩm, thương hiệu..."
            className="w-full border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        {/* Menu điều hướng */}
        <div className="flex items-center gap-4 text-sm text-gray-700">
          <button className="hover:text-orange-500">Đăng nhập</button>
          <button className="hover:text-orange-500">Đăng ký</button>
          <button className="hidden md:flex items-center gap-1 hover:text-orange-500">
            <Bell className="w-4 h-4" /> Thông báo
          </button>
          <button className="hidden md:flex items-center gap-1 hover:text-orange-500">
            <HelpCircle className="w-4 h-4" /> Hỗ trợ
          </button>
          <button className="hidden lg:block hover:text-orange-500">Trở thành người bán</button>
          <button className="hidden lg:block hover:text-orange-500">Kênh người bán</button>
          <button className="flex items-center gap-1 hover:text-orange-500">
            <ShoppingCart className="w-5 h-5" /> Giỏ hàng
          </button>
        </div>
      </div>
    </header>
  );
}
            