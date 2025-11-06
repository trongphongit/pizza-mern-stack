import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import SearchPage from "../pages/SearchPage";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ForgotPassword from "../pages/ForgotPassword";
import OtpVerification from "../pages/OtpVerification";
import ResetPassword from "../pages/ResetPassword";
import DashboardUser from "../layouts/DashboardUser";
import ProfileUser from "../pages/MenuItemUser/ProfileUser";
import DashboardAdmin from "../layouts/DashboardAdmin";
import OrdersUser from "../pages/MenuItemUser/OrdersUser";
import FavoriteProductsUser from "../pages/MenuItemUser/FavoriteProductsUser";
import AddressUser from "../pages/MenuItemUser/AddressUser";
import AllOrders from "../pages/MenuItemAdmin/Orders Management/AllOrders";
import OrderTracking from "../pages/MenuItemUser/OrderTracking";
import PendingOrders from "../pages/MenuItemAdmin/Orders Management/PendingOrders";
import DashboardDelivery from "../layouts/DashboardDelivery";
import DeliveringOrders from "../pages/MenuItemAdmin/Orders Management/DeliveringOrders";
import DeliveredOrders from "../pages/MenuItemAdmin/Orders Management/DeliveredOrders";
import ProductList from "../pages/MenuItemAdmin/Product/ProductList";
import AddProduct from "../pages/MenuItemAdmin/Product/AddProduct";
import MainCategoryList from "../pages/MenuItemAdmin/Category Management/MainCategoryList";
import SubCategoryList from "../pages/MenuItemAdmin/Category Management/SubCategoryList";
import AllUsers from "../pages/MenuItemAdmin/User Management/AllUsers";
import CouponList from "../pages/MenuItemAdmin/Coupons/CouponList";
import CreateCoupon from "../pages/MenuItemAdmin/Coupons/CreateCoupon";
import NotificationHistory from "../pages/MenuItemAdmin/Notifications/NotificationHistory";
import SendNotification from "../pages/MenuItemAdmin/Notifications/SendNotification";
import RevenueReport from "../pages/MenuItemAdmin/Reports & Analytics/RevenueReport";
import AllReviews from "../pages/MenuItemAdmin/Reviews/AllReviews";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "tim-kiem",
        element: <SearchPage />,
      },
      {
        path: "dang-nhap",
        element: <Login />,
      },
      {
        path: "dang-ky",
        element: <Register />,
      },
      {
        path: "quen-mat-khau",
        element: <ForgotPassword />,
      },
      {
        path: "xac-thuc-otp",
        element: <OtpVerification />,
      },
      {
        path: "dat-lai-mat-khau",
        element: <ResetPassword />,
      },

      {
        path: "nguoi-dung/bang-dieu-khien",
        element: <DashboardUser />,
        children: [
          {
            path: "tai-khoan-cua-toi",
            element: <ProfileUser />,
          },
          {
            path: "don-hang-da-dat",
            element: <OrdersUser />,
          },
          {
            path: "theo-doi-don-hang",
            element: <OrderTracking />,
          },
          {
            path: "san-pham-yeu-thich",
            element: <FavoriteProductsUser />,
          },
          {
            path: "luu-dia-chi",
            element: <AddressUser />,
          },
        ],
      },
    ],
  },

  {
    path: "quan-tri-vien/bang-dieu-khien",
    element: <DashboardAdmin />,
    children: [
      {
        path: "tat-ca-don-hang",
        element: <AllOrders />,
      },
      {
        path: "don-hang-cho-xu-ly",
        element: <PendingOrders />,
      },
      {
        path: "don-hang-dang-giao",
        element: <DeliveringOrders />,
      },
      {
        path: "don-hang-da-giao",
        element: <DeliveredOrders />,
      },
      {
        path: "danh-sach-san-pham",
        element: <ProductList />,
      },
      {
        path: "them-san-pham-moi",
        element: <AddProduct />,
      },
      {
        path: "danh-muc-chinh",
        element: <MainCategoryList />,
      },
      {
        path: "danh-muc-phu",
        element: <SubCategoryList />,
      },
      {
        path: "tat-ca-nguoi-dung",
        element: <AllUsers />,
      },
      {
        path: "danh-sach-ma-giam-gia",
        element: <CouponList />,
      },
      {
        path: "tao-ma-moi",
        element: <CreateCoupon />,
      },
      {
        path: "tat-ca-danh-gia",
        element: <AllReviews />,
      },
      {
        path: "gui-thong-bao",
        element: <SendNotification />,
      },
      {
        path: "lich-su-thong-bao",
        element: <NotificationHistory />,
      },
      {
        path: "bao-cao-doanh-thu",
        element: <RevenueReport />,
      },
    ],
  },

  {
    path: "nhan-vien-giao-hang/bang-dieu-khien",
    element: <DashboardDelivery />,
  },
]);

export default router;
