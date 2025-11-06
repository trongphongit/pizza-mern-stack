import React, { useState, useEffect, useRef } from "react";
import { User, ShoppingCart, Menu, X, Bell } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/logo_tp.png";
import Search from "./Search.jsx";
import { useSelector } from "react-redux";
import UserMenu from "./UserMenu.jsx";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Mobile menu
  const [openUserMenu, setOpenUserMenu] = useState(false); // Dropdown menu
  const [openNotifications, setOpenNotifications] = useState(false);
  const user = useSelector((state) => state.user); // Redux user
  const navigate = useNavigate();
  const userMenuRef = useRef(null);

  const menuItems = [
    { name: "Trang Chủ", path: "/" },
    { name: "Dịch Vụ", path: "/dich-vu" },
    { name: "Thực Đơn", path: "/thuc-don" },
    { name: "Combo", path: "/combo" },
    { name: "Khuyến Mãi", path: "/khuyen-mai" },
    { name: "Tin Tức", path: "/tin-tuc" },
  ];

  const redirectToLoginPage = () => {
    navigate("/dang-nhap");
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setOpenUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleUserIconClick = (e) => {
    e.stopPropagation();
    setOpenNotifications(false);

    if (!user?._id) {
      redirectToLoginPage();
    } else {
      setOpenUserMenu(!openUserMenu);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white dark:bg-gray-900 shadow-md z-50 transition-all duration-300">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="w-12 h-12" />
        </Link>

        {/* Desktop menu */}
        <ul className="hidden lg:flex items-center space-x-8 uppercase text-sm font-semibold text-gray-900 dark:text-gray-100">
          {menuItems.map((item, i) => (
            <li key={i}>
              <Link
                to={item.path}
                className="hover:text-red-500 transition-colors"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Search + icons */}
        <div className="flex items-center space-x-4 text-gray-900 dark:text-gray-100 relative">
          <Search />

          {/* Notification (Giữ nguyên) */}
          <div className="relative">
            <button
              onClick={() => {
                setOpenNotifications(!openNotifications);
                setOpenUserMenu(false);
              }}
              className="relative hover:text-red-500 transition-colors"
            >
              <Bell size={22} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                5
              </span>
            </button>

            {openNotifications && (
              <div className="absolute top-12 right-1/2 translate-x-1/2 lg:right-0 lg:translate-x-0 w-72 bg-white dark:bg-gray-800 shadow-lg rounded-lg p-4 text-sm z-50">
                <p className="font-semibold mb-2 border-b pb-2">Thông báo</p>
                <ul className="space-y-2">
                  <li className="hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded cursor-pointer">
                    Đơn hàng #1234 đã được giao
                  </li>
                  <li className="hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded cursor-pointer">
                    Bạn có ưu đãi mới!
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* User menu */}
          <div className="relative" ref={userMenuRef}>
            <button
              onClick={handleUserIconClick}
              className="flex items-center hover:text-red-500 transition-colors"
            >
              <User size={22} />
            </button>

            {/* Chỉ render dropdown menu khi user ĐÃ đăng nhập và menu đang mở */}
            {user?._id && openUserMenu && (
              <div className="absolute top-12 right-1/2 translate-x-1/2 lg:right-0 lg:translate-x-0 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 min-w-56 z-50">
                <UserMenu closeMenu={() => setOpenUserMenu(false)} />
              </div>
            )}
          </div>

          <Link
            to="/gio-hang"
            className="hover:text-red-500 transition-colors relative"
          >
            <ShoppingCart size={22} />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </Link>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 hover:text-red-500 transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <div
        className={`lg:hidden fixed inset-0 bg-white dark:bg-gray-900 bg-opacity-95 z-40 flex flex-col items-center justify-center transform transition-transform duration-500 ${
          isMenuOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0"
        }`}
      >
        <button
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-6 right-6 text-gray-700 dark:text-gray-100"
        >
          <X size={30} />
        </button>

        <ul className="flex flex-col items-center space-y-6 text-2xl uppercase font-semibold text-gray-900 dark:text-gray-100 text-center">
          {menuItems.map((item, i) => (
            <li key={i}>
              <Link
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-red-500 transition-colors"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Header;
