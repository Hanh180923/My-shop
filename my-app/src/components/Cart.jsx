import React from "react";
import { useApp } from "../context/AppContext";

export default function Cart() {
  const { cart, updateQty, removeFromCart, total, clearCart } = useApp();

  return (
    <div className="max-w-6xl mx-auto px-4 mt-28">
      <h2 className="text-xl md:text-2xl font-semibold mb-4 text-gray-800">🛒 Giỏ hàng của bạn</h2>

      {cart.length === 0 ? (
        <div className="text-center py-10 text-gray-500 text-lg">Giỏ hàng trống</div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Danh sách sản phẩm */}
            <div className="md:col-span-8 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex flex-col md:flex-row gap-4 items-center border-b pb-4"
                >
                  <img
                    src={item.product.image}
                    className="w-24 h-24 object-cover rounded-md"
                    alt={item.product.name}
                  />
                  <div className="flex-1 w-full">
                    <div className="font-medium text-gray-800">{item.product.name}</div>
                    <div className="text-sm text-gray-500">{item.product.category}</div>
                    <div className="mt-2 text-pink-600 font-semibold">
                      Giá: {item.product.price.toLocaleString()} ₫
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateQty(item.product.id, Math.max(1, item.qty - 1))
                      }
                      className="px-3 py-1 border rounded hover:bg-gray-100"
                    >
                      -
                    </button>
                    <div className="min-w-[32px] text-center">{item.qty}</div>
                    <button
                      onClick={() => updateQty(item.product.id, item.qty + 1)}
                      className="px-3 py-1 border rounded hover:bg-gray-100"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="ml-4 text-red-500 hover:underline text-sm"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Tổng tiền & thao tác */}
            <div className="md:col-span-4">
              <div className="p-4 bg-gray-50 rounded-lg border">
                <div className="text-sm text-gray-600 mb-1">Tổng cộng:</div>
                <div className="text-2xl font-bold text-pink-600">
                  {total.toLocaleString()} ₫
                </div>
                <button className="w-full mt-4 bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition">
                  Thanh toán
                </button>
                <button
                  onClick={clearCart}
                  className="w-full mt-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition"
                >
                  Xóa giỏ hàng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
