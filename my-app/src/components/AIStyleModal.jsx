import React from "react";
import { XMarkIcon } from "@heroicons/react/24/outline"; // npm install @heroicons/react

export default function AIStyleModal({ product, onClose }) {
  if (!product) return null;

  const styles = [
    {
      name: "👔 Đi làm",
      suggest: ["Quần tây", "Áo blazer", "Giày cao gót"],
      color: "bg-blue-50",
    },
    {
      name: "💼 Thanh lịch",
      suggest: ["Chân váy dài", "Áo sơ mi trắng", "Giày búp bê"],
      color: "bg-pink-50",
    },
    {
      name: "🕶️ Retro",
      suggest: ["Quần ống loe", "Áo croptop", "Kính vintage"],
      color: "bg-yellow-50",
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl w-[90%] max-w-md p-6 relative shadow-xl animate-scale-in">
        {/* Nút đóng */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
        >
          <XMarkIcon className="h-6 w-6" />
        </button>

        {/* Tiêu đề */}
        <h2 className="text-base md:text-lg font-semibold mb-4 text-center text-gray-800">
          Gợi ý phối đồ cho{" "}
          <span className="text-orange-500 font-bold">{product.name}</span>
        </h2>

        {/* Danh sách phong cách */}
        <div className="grid grid-cols-1 gap-4">
          {styles.map((s, i) => (
            <div
              key={i}
              className={`rounded-lg p-4 border border-transparent hover:border-orange-400 transition duration-200 ${s.color}`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{s.name}</span>
              </div>
              <ul className="list-disc list-inside text-gray-700 text-sm pl-2">
                {s.suggest.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Nút đóng */}
        <button
          onClick={onClose}
          className="mt-6 w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition font-medium"
        >
          Đóng
        </button>
      </div>
    </div>
  );
}
