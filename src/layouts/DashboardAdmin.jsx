import React, { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import {
  MdDashboard,
  MdShoppingCart,
  MdInventory,
  MdCategory,
  MdPeople,
  MdLocalOffer,
  MdDeliveryDining,
  MdStar,
  MdNotifications,
  MdMenu,
  MdClose,
  MdExpandMore,
  MdTrendingUp,
  MdTrendingDown,
  MdLogout,
  MdAttachMoney,
  MdStore,
  MdPerson,
  MdShoppingBag,
  MdOutlineInventory2,
  MdClose as MdCloseIcon,
  MdReceipt,
  MdPayment,
  MdRateReview,
  MdAnalytics,
  MdAdd,
} from "react-icons/md";
import {
  FaFileExcel,
  FaChartLine,
  FaUsers,
  FaBoxes,
  FaCreditCard,
} from "react-icons/fa";
import logo from "../assets/logo_tp.png";

const DashboardAdmin = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState({});
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const location = useLocation();

  const toggleSubmenu = (key) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Hàm xuất file Excel
  const exportToExcel = (dataType) => {
    console.log(`Xuất file Excel cho: ${dataType}`);
    alert(`Đang xuất file Excel cho ${dataType}...`);
    setIsExportMenuOpen(false);
  };

  const exportOptions = [
    {
      category: "Báo cáo tổng hợp",
      options: [
        { label: "Báo cáo tổng quan", value: "overview" },
        { label: "Báo cáo tài chính", value: "financial" },
      ],
    },
    {
      category: "Dữ liệu chi tiết",
      options: [
        { label: "Toàn bộ đơn hàng", value: "all_orders" },
        { label: "Sản phẩm & kho hàng", value: "products_inventory" },
        { label: "Khách hàng & đánh giá", value: "customers_reviews" },
      ],
    },
  ];

  // Menu items được thiết kế lại phù hợp với models
  const menuItems = [
    {
      icon: <MdDashboard />,
      label: "Dashboard",
      to: "/quan-tri-vien/bang-dieu-khien",
    },
    {
      icon: <MdShoppingCart />,
      label: "Quản lý Đơn hàng",
      to: "/orders-management",
      badge: "12",
      children: [
        {
          label: "Tất cả đơn hàng",
          to: "/quan-tri-vien/bang-dieu-khien/tat-ca-don-hang",
        },
        {
          label: "Đơn hàng chờ xử lý",
          to: "/quan-tri-vien/bang-dieu-khien/don-hang-cho-xu-ly",
        },
        {
          label: "Đơn hàng đang giao",
          to: "/quan-tri-vien/bang-dieu-khien/don-hang-dang-giao",
        },
        {
          label: "Đơn hàng đã giao",
          to: "/quan-tri-vien/bang-dieu-khien/don-hang-da-giao",
        },
      ],
    },
    {
      icon: <MdOutlineInventory2 />,
      label: "Sản phẩm",
      to: "/product-inventoey",
      children: [
        {
          label: "Danh sách sản phẩm",
          to: "/quan-tri-vien/bang-dieu-khien/danh-sach-san-pham",
        },
        {
          label: "Thêm sản phẩm mới",
          to: "/quan-tri-vien/bang-dieu-khien/them-san-pham-moi",
          icon: <MdAdd className="text-sm" />,
        },
      ],
    },
    {
      icon: <MdCategory />,
      label: "Danh mục",
      to: "/category-management",
      children: [
        {
          label: "Danh mục chính",
          to: "/quan-tri-vien/bang-dieu-khien/danh-muc-chinh",
        },
        {
          label: "Danh mục phụ",
          to: "/quan-tri-vien/bang-dieu-khien/danh-muc-phu",
        },
      ],
    },
    {
      icon: <MdPeople />,
      label: "Quản lý Người dùng",
      to: "/user-management",
      children: [
        {
          label: "Tất cả người dùng",
          to: "/quan-tri-vien/bang-dieu-khien/tat-ca-nguoi-dung",
        },
      ],
    },
    {
      icon: <MdLocalOffer />,
      label: "Mã giảm giá",
      to: "/coupons",
      children: [
        {
          label: "Danh sách mã giảm giá",
          to: "/quan-tri-vien/bang-dieu-khien/danh-sach-ma-giam-gia",
        },
        {
          label: "Tạo mã mới",
          to: "/quan-tri-vien/bang-dieu-khien/tao-ma-moi",
          icon: <MdAdd className="text-sm" />,
        },
      ],
    },

    {
      icon: <MdRateReview />,
      label: "Đánh giá",
      to: "/reviews",
      children: [
        {
          label: "Tất cả đánh giá",
          to: "/quan-tri-vien/bang-dieu-khien/tat-ca-danh-gia",
        },
      ],
    },
    {
      icon: <MdNotifications />,
      label: "Thông báo",
      to: "/notifications",
      children: [
        {
          label: "Gửi thông báo",
          to: "/quan-tri-vien/bang-dieu-khien/gui-thong-bao",
          icon: <MdAdd className="text-sm" />,
        },
        {
          label: "Lịch sử thông báo",
          to: "/quan-tri-vien/bang-dieu-khien/lich-su-thong-bao",
        },
      ],
    },
    {
      icon: <MdAnalytics />,
      label: "Báo cáo & Phân tích",
      to: "/reports",
      children: [
        {
          label: "Báo cáo doanh thu",
          to: "/quan-tri-vien/bang-dieu-khien/bao-cao-doanh-thu",
        },
      ],
    },
  ];

  const MenuItem = ({ item }) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedMenus[item.to];
    const isActive =
      location.pathname === item.to ||
      (item.children &&
        item.children.some((child) => location.pathname === child.to));

    return (
      <div className="mb-1">
        {hasChildren ? (
          <button
            onClick={() => toggleSubmenu(item.to)}
            className={`w-full flex items-center justify-between px-3 sm:px-4 py-3 rounded-xl transition-all duration-300 group ${
              isActive
                ? "text-orange-600 bg-gradient-to-r from-orange-50 to-orange-25"
                : "text-gray-600 hover:text-orange-600 hover:bg-gradient-to-r hover:from-orange-50 hover:to-transparent"
            }`}
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-lg sm:text-xl group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </span>
              <span className="font-medium text-xs sm:text-sm">
                {item.label}
              </span>
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              {item.badge && (
                <span className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full shadow-sm min-w-[20px] text-center">
                  {item.badge}
                </span>
              )}
              {hasChildren && (
                <span
                  className="transition-transform duration-300 text-sm sm:text-base"
                  style={{
                    transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                >
                  <MdExpandMore />
                </span>
              )}
            </div>
          </button>
        ) : (
          <Link
            to={item.to}
            className={`w-full flex items-center justify-between px-3 sm:px-4 py-3 rounded-xl transition-all duration-300 group ${
              isActive
                ? "text-orange-600 bg-gradient-to-r from-orange-50 to-orange-25"
                : "text-gray-600 hover:text-orange-600 hover:bg-gradient-to-r hover:from-orange-50 hover:to-transparent"
            }`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-lg sm:text-xl group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </span>
              <span className="font-medium text-xs sm:text-sm">
                {item.label}
              </span>
            </div>
            {item.badge && (
              <span className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full shadow-sm min-w-[20px] text-center">
                {item.badge}
              </span>
            )}
          </Link>
        )}

        {hasChildren && (
          <div
            className={`overflow-hidden transition-all duration-300 ${
              isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="ml-8 sm:ml-11 mt-1 space-y-1 border-l-2 border-gray-100 pl-2 sm:pl-3">
              {item.children.map((child, idx) => {
                const isChildActive = location.pathname === child.to;
                return (
                  <Link
                    key={idx}
                    to={child.to}
                    className={`block w-full text-left px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg transition-all duration-200 ${
                      isChildActive
                        ? "text-orange-600 bg-orange-50 font-medium"
                        : "text-gray-500 hover:text-orange-600 hover:bg-orange-50"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <div className="flex items-center gap-1 sm:gap-2">
                      {child.icon && (
                        <span className="text-xs">{child.icon}</span>
                      )}
                      <span className="break-words">{child.label}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Component Modal xuất Excel - Responsive
  const ExportModal = () => (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-all duration-300 ${
          isExportMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsExportMenuOpen(false)}
      />

      {/* Modal */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-300 flex items-center justify-center p-2 sm:p-4 ${
          isExportMenuOpen
            ? "opacity-100 scale-100"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4 sm:p-6 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <FaFileExcel className="text-white text-lg sm:text-2xl" />
                <div>
                  <h2 className="text-base sm:text-xl font-bold text-white">
                    Xuất dữ liệu ra Excel
                  </h2>
                  <p className="text-green-100 text-xs sm:text-sm mt-0.5">
                    Chọn loại dữ liệu bạn muốn xuất file
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsExportMenuOpen(false)}
                className="p-1 sm:p-2 hover:bg-white/20 rounded-xl transition-all duration-300"
              >
                <MdCloseIcon className="text-white text-base sm:text-xl" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-3 sm:p-6 overflow-y-auto">
            <div className="grid grid-cols-1 gap-3 sm:gap-6">
              {exportOptions.map((category, categoryIndex) => (
                <div key={categoryIndex} className="space-y-2 sm:space-y-4">
                  <h3 className="font-semibold text-gray-800 text-sm sm:text-base border-b border-gray-200 pb-1 sm:pb-2">
                    {category.category}
                  </h3>
                  <div className="space-y-1 sm:space-y-2">
                    {category.options.map((option, optionIndex) => (
                      <button
                        key={optionIndex}
                        onClick={() => exportToExcel(option.label)}
                        className="w-full flex items-center gap-2 sm:gap-3 p-2 sm:p-3 text-left rounded-lg sm:rounded-xl border border-gray-200 hover:border-green-500 hover:bg-green-50 transition-all duration-200 group active:scale-95"
                      >
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-500 transition-all duration-200 flex-shrink-0">
                          <FaFileExcel className="text-green-600 group-hover:text-white text-xs sm:text-sm" />
                        </div>
                        <span className="text-xs sm:text-sm font-medium text-gray-700 group-hover:text-green-700 break-words flex-1">
                          {option.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 p-3 sm:p-4 bg-gray-50 flex-shrink-0">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-3">
              <span className="text-xs text-gray-500 text-center sm:text-left">
                File sẽ được tải xuống tự động
              </span>
              <div className="flex gap-2 sm:gap-3">
                <button
                  onClick={() => setIsExportMenuOpen(false)}
                  className="flex-1 sm:flex-none px-3 sm:px-4 py-2 border border-gray-300 text-gray-700 rounded-lg sm:rounded-xl hover:bg-gray-100 transition-all duration-300 active:scale-95 text-xs sm:text-sm"
                >
                  Đóng
                </button>
                <button
                  onClick={() => exportToExcel("Tất cả dữ liệu")}
                  className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg sm:rounded-xl hover:shadow-lg transition-all duration-300 active:scale-95 text-xs sm:text-sm"
                >
                  Xuất tất cả
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  // Hàm kiểm tra xem có phải là trang dashboard không
  const isDashboardPage =
    location.pathname === "/quan-tri-vien/bang-dieu-khien";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-orange-50/20 to-gray-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40 border-b border-gray-100">
        <div className="px-3 sm:px-4 lg:px-6 h-14 sm:h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-1.5 sm:p-2 hover:bg-orange-50 rounded-xl transition-all duration-300"
            >
              {isMobileMenuOpen ? (
                <MdClose className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
              ) : (
                <MdMenu className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
              )}
            </button>
            <img src={logo} alt="Logo" className="h-8 sm:h-10 w-auto" />
            <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent hidden sm:block">
              Pizza Admin
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Nút xuất Excel duy nhất */}
            <button
              onClick={() => setIsExportMenuOpen(true)}
              className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg sm:rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 text-xs sm:text-sm"
            >
              <FaFileExcel className="text-sm sm:text-lg" />
              <span className="hidden sm:inline">Xuất Excel</span>
            </button>

            <button className="relative p-1.5 sm:p-2.5 hover:bg-orange-50 rounded-xl transition-all duration-300">
              <MdNotifications className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
              <span className="absolute top-1 right-1 sm:top-2 sm:right-2 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-r from-red-500 to-orange-500 rounded-full animate-pulse"></span>
            </button>

            <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-3 border-l border-gray-200">
              <div className="hidden sm:block text-right">
                <p className="text-xs text-gray-500">Quản trị viên</p>
              </div>

              {/* Nút đăng xuất */}
              <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-300 text-xs sm:text-sm">
                <MdLogout className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:block font-medium">Đăng xuất</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Modal xuất Excel */}
      <ExportModal />

      <div className="flex flex-1">
        {/* Sidebar Desktop */}
        <aside className="hidden lg:block w-64 xl:w-72 bg-white/80 backdrop-blur-md border-r border-gray-100 sticky top-14 sm:top-16 self-start h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent hover:scrollbar-thumb-gray-400">
          <nav className="p-3 sm:p-4">
            {menuItems.map((item, index) => (
              <MenuItem key={index} item={item} />
            ))}
          </nav>
        </aside>

        {/* Sidebar Mobile */}
        {isMobileMenuOpen && (
          <>
            <div
              className="lg:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            ></div>
            <aside className="lg:hidden w-64 sm:w-72 bg-white fixed left-0 top-0 sm:top-16 bottom-0 overflow-y-auto z-50 shadow-2xl transform transition-transform duration-300 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
              <div className="h-full">
                <nav className="p-3 sm:p-4">
                  {menuItems.map((item, index) => (
                    <MenuItem key={index} item={item} />
                  ))}
                </nav>
              </div>
            </aside>
          </>
        )}
        {/* Main Content */}
        <main className="flex-1 min-h-screen w-full">
          <div className="p-3 sm:p-4 lg:p-6">
            <div className="max-w-7xl mx-auto">
              {/* Chỉ hiển thị Dashboard Content khi ở trang dashboard */}
              {isDashboardPage ? (
                <div className="space-y-4 sm:space-y-6">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                        Tổng quan Hệ thống
                      </h2>
                      <p className="text-gray-500 text-xs sm:text-sm mt-1">
                        Quản lý cửa hàng pizza - Thống kê và phân tích dữ liệu
                      </p>
                    </div>
                  </div>

                  {/* Stats Cards */}
                  <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
                    <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                      <div className="flex items-start justify-between mb-3 sm:mb-4">
                        <div>
                          <p className="text-xs sm:text-sm text-gray-500 font-medium mb-1">
                            Doanh thu hôm nay
                          </p>
                          <p className="text-lg sm:text-2xl font-bold text-gray-800">
                            25.8M ₫
                          </p>
                          <div className="flex items-center gap-1 sm:gap-2 mt-1 sm:mt-2">
                            <MdTrendingUp className="text-green-500 text-xs sm:text-sm" />
                            <span className="text-xs text-green-600 font-semibold">
                              +12.5%
                            </span>
                          </div>
                        </div>
                        <div className="w-8 h-8 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
                          <MdAttachMoney className="text-white text-sm sm:text-xl" />
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                      <div className="flex items-start justify-between mb-3 sm:mb-4">
                        <div>
                          <p className="text-xs sm:text-sm text-gray-500 font-medium mb-1">
                            Đơn hàng mới
                          </p>
                          <p className="text-lg sm:text-2xl font-bold text-gray-800">
                            156
                          </p>
                          <div className="flex items-center gap-1 sm:gap-2 mt-1 sm:mt-2">
                            <MdTrendingUp className="text-green-500 text-xs sm:text-sm" />
                            <span className="text-xs text-green-600 font-semibold">
                              +8.2%
                            </span>
                          </div>
                        </div>
                        <div className="w-8 h-8 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
                          <MdShoppingBag className="text-white text-sm sm:text-xl" />
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                      <div className="flex items-start justify-between mb-3 sm:mb-4">
                        <div>
                          <p className="text-xs sm:text-sm text-gray-500 font-medium mb-1">
                            Khách hàng mới
                          </p>
                          <p className="text-lg sm:text-2xl font-bold text-gray-800">
                            42
                          </p>
                          <div className="flex items-center gap-1 sm:gap-2 mt-1 sm:mt-2">
                            <MdTrendingDown className="text-red-500 text-xs sm:text-sm" />
                            <span className="text-xs text-red-600 font-semibold">
                              -2.4%
                            </span>
                          </div>
                        </div>
                        <div className="w-8 h-8 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
                          <MdPerson className="text-white text-sm sm:text-xl" />
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                      <div className="flex items-start justify-between mb-3 sm:mb-4">
                        <div>
                          <p className="text-xs sm:text-sm text-gray-500 font-medium mb-1">
                            Tổng sản phẩm
                          </p>
                          <p className="text-lg sm:text-2xl font-bold text-gray-800">
                            1,248
                          </p>
                          <div className="flex items-center gap-1 sm:gap-2 mt-1 sm:mt-2">
                            <MdTrendingUp className="text-green-500 text-xs sm:text-sm" />
                            <span className="text-xs text-green-600 font-semibold">
                              +5.1%
                            </span>
                          </div>
                        </div>
                        <div className="w-8 h-8 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
                          <MdStore className="text-white text-sm sm:text-xl" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Charts Row 1 */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                    <div className="lg:col-span-2 bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center justify-between mb-4 sm:mb-6">
                        <h3 className="text-base sm:text-lg font-bold text-gray-800">
                          Doanh thu theo tháng
                        </h3>
                        <select className="px-2 sm:px-3 py-1 text-xs sm:text-sm border border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-300">
                          <option>2024</option>
                          <option>2023</option>
                        </select>
                      </div>
                      <div className="h-48 sm:h-64 lg:h-80 flex items-center justify-center bg-gradient-to-br from-orange-50 to-transparent rounded-lg sm:rounded-xl border-2 border-dashed border-orange-200">
                        <div className="text-center">
                          <FaChartLine className="text-4xl sm:text-6xl text-orange-300 mx-auto mb-2 sm:mb-3" />
                          <p className="text-xs sm:text-sm text-gray-400">
                            Biểu đồ cột doanh thu
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 hover:shadow-lg transition-all duration-300">
                      <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-4 sm:mb-6">
                        Top sản phẩm bán chạy
                      </h3>
                      <div className="h-48 sm:h-64 lg:h-80 flex items-center justify-center bg-gradient-to-br from-purple-50 to-transparent rounded-lg sm:rounded-xl border-2 border-dashed border-purple-200">
                        <div className="text-center">
                          <FaChartLine className="text-4xl sm:text-6xl text-purple-300 mx-auto mb-2 sm:mb-3" />
                          <p className="text-xs sm:text-sm text-gray-400">
                            Biểu đồ top 5
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Charts Row 2 */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                    <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center justify-between mb-4 sm:mb-6">
                        <h3 className="text-base sm:text-lg font-bold text-gray-800">
                          Phân tích đơn hàng
                        </h3>
                        <select className="px-2 sm:px-3 py-1 text-xs sm:text-sm border border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-300">
                          <option>Tháng này</option>
                          <option>Tháng trước</option>
                        </select>
                      </div>
                      <div className="h-40 sm:h-60 lg:h-72 flex items-center justify-center bg-gradient-to-br from-blue-50 to-transparent rounded-lg sm:rounded-xl border-2 border-dashed border-blue-200">
                        <div className="text-center">
                          <MdReceipt className="text-4xl sm:text-6xl text-blue-300 mx-auto mb-2 sm:mb-3" />
                          <p className="text-xs sm:text-sm text-gray-400">
                            Phân tích trạng thái đơn hàng
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 hover:shadow-lg transition-all duration-300">
                      <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-4 sm:mb-6">
                        Khách hàng & Đánh giá
                      </h3>
                      <div className="h-40 sm:h-60 lg:h-72 flex items-center justify-center bg-gradient-to-br from-green-50 to-transparent rounded-lg sm:rounded-xl border-2 border-dashed border-green-200">
                        <div className="text-center">
                          <FaUsers className="text-4xl sm:text-6xl text-green-300 mx-auto mb-2 sm:mb-3" />
                          <p className="text-xs sm:text-sm text-gray-400">
                            Phân tích đánh giá khách hàng
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                // Hiển thị nội dung của các trang khác thông qua Outlet
                <Outlet />
              )}
            </div>
          </div>
        </main>
      </div>

      <style jsx>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 10px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }

        @media (min-width: 475px) {
          .xs\\:grid-cols-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>
    </div>
  );
};

export default DashboardAdmin;
