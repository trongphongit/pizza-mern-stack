import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  User,
  ShoppingCart,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Package,
  Award,
  Tag,
  Shield,
  Clock,
  Flame,
  Users,
} from "lucide-react";
import Footer from "../components/Footer";
import Header from "../components/Header";

const pizzaProducts = [
  {
    id: 1,
    name: "Pizza Margherita",
    price: 129000,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
    category: "Cổ điển",
  },
  {
    id: 2,
    name: "Pizza Pepperoni",
    price: 149000,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400",
    category: "Cổ điển",
  },
  {
    id: 3,
    name: "Pizza Hawaii",
    price: 139000,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400",
    category: "Đặc biệt",
  },
  {
    id: 4,
    name: "Pizza Gà BBQ",
    price: 159000,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400",
    category: "Cao cấp",
  },
  {
    id: 5,
    name: "Pizza Rau Củ",
    price: 139000,
    image: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=400",
    category: "Chay",
  },
];

const comboDeals = [
  {
    id: 6,
    name: "Combo Gia Đình",
    price: 299000,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
    desc: "2 Pizza Lớn + Khoai Tây",
  },
  {
    id: 7,
    name: "Combo Tiệc Tùng",
    price: 399000,
    image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=400",
    desc: "3 Pizza Vừa + Nước Ngọt",
  },
  {
    id: 8,
    name: "Combo Đôi",
    price: 199000,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400",
    desc: "1 Pizza Lớn + 2 Nước",
  },
  {
    id: 9,
    name: "Combo Một Mình",
    price: 99000,
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=400",
    desc: "1 Pizza Nhỏ + 1 Nước",
  },
];

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const bannerSlides = [
    {
      title: "Pizza Nóng Giòn Giao Nhanh",
      subtitle: "Đặt Ngay",
      image: "/Banner-1.png",
      link: "/products",
    },
    {
      title: "Hương Vị Ý Đích Thực",
      subtitle: "Đặt Ngay",
      image: "/Banner.png",
      link: "/products",
    },
    {
      title: "Pizza Từng Miếng Hoàn Hảo",
      subtitle: "Đặt Ngay",
      image: "/Banner-3.png",
      link: "/products",
    },
  ];

  return (
    <div className="font-sans">
      <Header onSearchClick={() => setIsSearchOpen(true)} />
      {/* Popup Tìm Kiếm */}
      <div
        className={`fixed inset-0 bg-white z-50 flex items-center justify-center transition-opacity transition-transform duration-300 ease-out ${
          isSearchOpen
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <button
          onClick={() => setIsSearchOpen(false)}
          className="absolute top-8 right-8 p-2 hover:rotate-90 transition-transform"
        >
          <X size={24} />
        </button>
        <div className="w-full max-w-3xl px-4 relative">
          <div className="relative">
            <input
              type="search"
              placeholder="Tìm kiếm pizza yêu thích của bạn..."
              className="w-full text-2xl border-b-2 border-gray-300 pb-2 focus:outline-none focus:border-red-500"
            />
            <button className="absolute right-0 top-0">
              <Search size={24} className="text-red-500" />
            </button>
          </div>
          <h5 className="text-sm uppercase tracking-wider mt-10 mb-4">
            Danh Mục
          </h5>
          <div className="flex flex-wrap gap-2 text-2xl">
            {[
              "Pizza Cổ Điển",
              "Pizza Cao Cấp",
              "Pizza Chay",
              "Combo",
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
      {/* Banner/Slider */}
      <section
        id="billboard"
        className="relative bg-red-50 pt-24 pb-16 overflow-hidden"
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-8 md:mb-0 ml-20">
              <h1
                key={`title-${currentSlide}`}
                className="text-4xl md:text-6xl font-bold uppercase mb-8 animate-fade-in-up"
              >
                {bannerSlides[currentSlide].title}
              </h1>
              <Link
                to={bannerSlides[currentSlide].link}
                className="bg-red-500 text-white px-8 py-3 uppercase tracking-wider hover:bg-red-600 hover:scale-105 transition-all rounded-full animate-fade-in-up animation-delay-200"
              >
                {bannerSlides[currentSlide].subtitle}
              </Link>
            </div>
            <div className="md:w-1/2 relative h-96 md:h-auto">
              <img
                key={`image-${currentSlide}`}
                src={bannerSlides[currentSlide].image}
                alt="Pizza"
                className="w-full h-96 max-w-md mx-auto object-contain drop-shadow-2xl animate-zoom-in"
              />
            </div>
          </div>
        </div>
        <button
          onClick={() =>
            setCurrentSlide(currentSlide === 0 ? 2 : currentSlide - 1)
          }
          className="absolute left-4 top-1/2 -translate-y-1/2 hover:text-red-500 hover:scale-110 transition-all bg-white rounded-full p-2 shadow-lg hover:shadow-2xl"
        >
          <ChevronLeft size={40} />
        </button>
        <button
          onClick={() =>
            setCurrentSlide(currentSlide === 2 ? 0 : currentSlide + 1)
          }
          className="absolute right-4 top-1/2 -translate-y-1/2 hover:text-red-500 hover:scale-110 transition-all bg-white rounded-full p-2 shadow-lg hover:shadow-2xl"
        >
          <ChevronRight size={40} />
        </button>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === idx
                  ? "bg-red-500 w-8"
                  : "bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes zoomIn {
          from {
            opacity: 0;
            transform: scale(0.8) rotate(-5deg);
          }
          to {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .animate-zoom-in {
          animation: zoomIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .animation-delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
        }
      `}</style>
      {/* Dịch Vụ */}
      <section id="company-services" className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Package size={28} />,
                title: "Giao Hàng Nhanh",
                desc: "Pizza nóng giao đến tận nhà trong 30 phút.",
              },
              {
                icon: <Flame size={28} />,
                title: "Nguyên Liệu Tươi",
                desc: "Làm từ nguyên liệu tươi ngon nhất hàng ngày.",
              },
              {
                icon: <Clock size={28} />,
                title: "Mở Cửa Muộn",
                desc: "Mở cửa đến 12h đêm cho bạn đói khuya.",
              },
              {
                icon: <Users size={28} />,
                title: "Combo Gia Đình",
                desc: "Combo đặc biệt dành cho cả gia đình.",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="flex gap-4 p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="text-red-500 flex-shrink-0">{service.icon}</div>
                <div>
                  <h3 className="text-lg font-semibold uppercase mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Thực Đơn Pizza */}
      <section id="pizza-menu" className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-semibold uppercase">Thực Đơn Pizza</h2>
            <button className="text-sm uppercase underline hover:no-underline text-red-500">
              Xem Tất Cả
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {pizzaProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      {/* Combo Deals */}
      <section id="combo-deals" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-semibold uppercase">
              Combo Khuyến Mãi
            </h2>
            <button className="text-sm uppercase underline hover:no-underline text-red-500">
              Xem Thêm
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {comboDeals.map((product) => (
              <ComboCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      {/* Khuyến Mãi Đặc Biệt */}
      <section
        id="yearly-sale"
        className="py-24 bg-gradient-to-r from-red-500 to-orange-500 text-white mt-16"
      >
        <div className="container mx-auto px-4">
          <div className="md:w-1/2">
            <h3 className="text-2xl mb-2 font-semibold"> Ưu Đãi Có Hạn</h3>
            <h2 className="text-5xl font-bold uppercase mb-4">Mua 2 Tặng 1</h2>
            <p className="text-xl mb-8 opacity-90">
              Áp dụng cho tất cả pizza lớn vào cuối tuần!
            </p>
            <Link
              to="/products"
              className="inline-block bg-white text-red-500 px-8 py-3 uppercase tracking-wider hover:bg-gray-100 transition-colors rounded-full font-semibold"
            >
              Đặt Ngay
            </Link>
          </div>
        </div>
      </section>
      {/* Tin Tức */}
      <section id="latest-blog" className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-semibold uppercase">
              Tin Tức Mới Nhất
            </h2>
            <button className="text-sm uppercase underline hover:no-underline text-red-500">
              Đọc Thêm
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                date: "15/03/2024",
                category: "Công thức",
                title: "Bí Quyết Làm Bột Pizza Hoàn Hảo",
                img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
              },
              {
                date: "20/03/2024",
                category: "Tin tức",
                title: "Topping Mùa Mới Đã Có Mặt",
                img: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400",
              },
              {
                date: "25/03/2024",
                category: "Mẹo hay",
                title: "Cách Hâm Nóng Pizza Như Chuyên Gia",
                img: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=400",
              },
            ].map((post, idx) => (
              <div
                key={idx}
                className="group cursor-pointer bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="overflow-hidden">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="uppercase text-sm text-gray-500 mb-2">
                    <span>{post.date}</span> -{" "}
                    <span className="text-red-500">{post.category}</span>
                  </div>
                  <h3 className="text-xl font-semibold uppercase group-hover:text-red-500 transition-colors">
                    {post.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Đăng Ký Nhận Tin */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:w-1/2">
              <h2 className="text-3xl uppercase mb-2">
                Nhận Ưu Đãi Độc Quyền!
              </h2>
              <p className="text-gray-400">
                Đăng ký để nhận thông báo về khuyến mãi và pizza mới.
              </p>
            </div>
            <div className="md:w-1/2">
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Nhập email của bạn"
                  className="flex-1 px-4 py-3 bg-white text-black rounded-lg"
                />
                <button className="bg-red-500 px-6 py-3 uppercase font-medium hover:bg-red-600 transition-colors rounded-lg">
                  Đăng Ký
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden">
        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-3 py-1 rounded-full z-10">
          {product.category}
        </span>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div
          className={`absolute inset-x-0 bottom-0 flex justify-center transition-all duration-300 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <button className="bg-red-500 text-white px-6 py-2 mb-4 flex items-center gap-2 uppercase text-sm hover:bg-red-600 transition-colors rounded-full shadow-lg">
            Thêm Vào Giỏ <ShoppingCart size={16} />
          </button>
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-center">
          <h3 className="uppercase font-semibold">{product.name}</h3>
          <span className="text-red-500 font-bold text-lg">
            {product.price.toLocaleString("vi-VN")}đ
          </span>
        </div>
      </div>
    </div>
  );
};

const ComboCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden">
        <span className="absolute top-2 right-2 bg-orange-500 text-white text-xs px-3 py-1 rounded-full z-10 font-semibold">
          COMBO
        </span>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div
          className={`absolute inset-x-0 bottom-0 flex justify-center transition-all duration-300 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Link to="/products">
            <button className="bg-orange-500 text-white px-6 py-2 mb-4 flex items-center gap-2 uppercase text-sm hover:bg-orange-600 transition-colors rounded-full shadow-lg">
              Đặt Ngay <ShoppingCart size={16} />
            </button>
          </Link>
        </div>
      </div>
      <div className="p-4">
        <h3 className="uppercase font-semibold mb-1">{product.name}</h3>
        <p className="text-gray-500 text-sm mb-2">{product.desc}</p>
        <span className="text-orange-500 font-bold text-lg">
          {product.price.toLocaleString("vi-VN")}đ
        </span>
      </div>
    </div>
  );
};

export default App;
