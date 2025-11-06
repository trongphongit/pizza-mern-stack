import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import { logout } from "../store/userSlice";
import toast from "react-hot-toast";
import AxiosToastError from "../utils/AxiosToastError";

const UserMenu = ({ closeMenu }) => {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await Axios({ ...SummaryApi.logout });
      if (response.data.success) {
        dispatch(logout());
        localStorage.clear();
        toast.success(response.data.message);
        closeMenu();
        navigate("/");
      }
    } catch (error) {
      AxiosToastError(error);
    }
  };

  return (
    <div className="text-gray-800 dark:text-gray-100">
      <div className="px-2 py-1 font-medium text-gray-700 border-b border-gray-300">
        Xin chào - {user.name}
      </div>
      <ul className="space-y-2">
        <li>
          <Link
            to="/nguoi-dung/bang-dieu-khien/tai-khoan-cua-toi"
            onClick={closeMenu}
            className="block hover:bg-red-200 transition-colors px-2 py-1 rounded"
          >
            Tài khoản của tôi
          </Link>
        </li>
        <li>
          <Link
            to="/nguoi-dung/bang-dieu-khien/don-hang-da-dat"
            onClick={closeMenu}
            className="block hover:bg-red-200 transition-colors px-2 py-1 rounded"
          >
            Đơn hàng đã đặt
          </Link>
        </li>
        <li>
          <Link
            to="/nguoi-dung/bang-dieu-khien/theo-doi-don-hang"
            onClick={closeMenu}
            className="block hover:bg-red-200 transition-colors px-2 py-1 rounded"
          >
            Theo dõi đơn hàng
          </Link>
        </li>
        <li>
          <Link
            to="/nguoi-dung/bang-dieu-khien/luu-dia-chi"
            onClick={closeMenu}
            className="block hover:bg-red-200 transition-colors px-2 py-1 rounded"
          >
            Lưu địa chỉ
          </Link>
        </li>
        <li>
          <Link
            to="/nguoi-dung/bang-dieu-khien/san-pham-yeu-thich"
            onClick={closeMenu}
            className="block hover:bg-red-200 transition-colors px-2 py-1 rounded"
          >
            Sản phẩm yêu thích
          </Link>
        </li>
        <li>
          <button
            onClick={handleLogout}
            className="w-full text-left block hover:bg-red-200 transition-colors px-2 py-1 rounded"
          >
            Đăng xuất
          </button>
        </li>
      </ul>
    </div>
  );
};

export default UserMenu;
