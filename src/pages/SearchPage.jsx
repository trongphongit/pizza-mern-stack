import React, { useState } from "react";
import { X, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

const SearchPage = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const clearInput = () => setQuery("");

  return (
    <div className="fixed inset-0 bg-white dark:bg-gray-900 z-50 flex flex-col items-center px-4 transition-transform duration-300 ease-out opacity-100 scale-100">
      {/* Nút đóng trang */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-6 right-6 p-2 hover:rotate-90 transition-transform"
      >
        <X size={28} className="text-gray-700 dark:text-gray-200" />
      </button>

      {/* Ô tìm kiếm */}
      <div className="w-full max-w-2xl mt-24 sm:mt-32 relative">
        <div className="relative flex items-center">
          <input
            type="text"
            placeholder="Tìm kiếm pizza yêu thích của bạn..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-xl sm:text-2xl border-b-2 border-gray-300 pb-2 pr-10 focus:outline-none focus:border-red-500 dark:bg-gray-900 dark:text-gray-100"
          />

          {/* Icon bên phải: Search hoặc X */}
          {query ? (
            <button
              onClick={clearInput}
              className="absolute right-0 top-0 p-1 hover:rotate-90 transition-transform"
              aria-label="Xóa nội dung"
            >
              <X size={24} className="text-gray-500 hover:text-red-500" />
            </button>
          ) : (
            <button
              onClick={() => alert(`Tìm kiếm: ${query || "Trống"}`)}
              className="absolute right-0 top-0 p-1"
              aria-label="Tìm kiếm"
            >
              <Search size={24} className="text-red-500" />
            </button>
          )}
        </div>
      </div>

      {/* Danh mục */}
      <div className="w-full max-w-3xl mt-10 sm:mt-16 text-center">
        <h5 className="text-sm uppercase tracking-wider mb-4 text-gray-600 dark:text-gray-300">
          Danh Mục
        </h5>
        <div className="flex flex-wrap gap-2 text-lg sm:text-2xl text-gray-800 dark:text-gray-100 justify-center">
          {[
            "Pizza Cổ Điển",
            "Pizza Cao Cấp",
            "Pizza Chay",
            "Combo Gia Đình",
            "Món Phụ",
            "Tráng Miệng",
            "Đồ Uống",
          ].map((cat, idx) => (
            <a
              key={idx}
              href="#"
              className="hover:text-red-500 transition-colors"
            >
              {cat}
              {idx < 6 && <span className="mx-2 text-gray-400">/</span>}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
