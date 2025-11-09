import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 mt-10 border-t">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
        {/* Cột 1 */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-900">Về TrendZ</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-orange-500">Giới thiệu</a></li>
            <li><a href="#" className="hover:text-orange-500">Tuyển dụng</a></li>
            <li><a href="#" className="hover:text-orange-500">Điều khoản</a></li>
            <li><a href="#" className="hover:text-orange-500">Chính sách bảo mật</a></li>
          </ul>
        </div>

        {/* Cột 2 */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-900">Hỗ trợ khách hàng</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-orange-500">Trung tâm trợ giúp</a></li>
            <li><a href="#" className="hover:text-orange-500">Hướng dẫn mua hàng</a></li>
            <li><a href="#" className="hover:text-orange-500">Thanh toán</a></li>
            <li><a href="#" className="hover:text-orange-500">Vận chuyển</a></li>
          </ul>
        </div>

        {/* Cột 3 */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-900">Kết nối với chúng tôi</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-orange-500">Facebook</a></li>
            <li><a href="#" className="hover:text-orange-500">Instagram</a></li>
            <li><a href="#" className="hover:text-orange-500">TikTok</a></li>
            <li><a href="#" className="hover:text-orange-500">YouTube</a></li>
          </ul>
        </div>

        {/* Cột 4 */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-900">Tải ứng dụng TrendZ</h3>
          <div className="flex gap-3">
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-10" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5f/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-10" />
          </div>
        </div>
      </div>

      {/* Dòng cuối */}
      <div className="text-center text-xs text-gray-500 py-4 border-t">
        © 2025 TrendZ – Web thời trang thông minh với gợi ý phối đồ AI
      </div>
    </footer>
  );
}
