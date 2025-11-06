import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa6";
import toast from "react-hot-toast";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import google from "../assets/google.png";
import AxiosToastError from "../utils/AxiosToastError";
import fetchUserDetails from "../utils/fetchUserDetails";
import { useDispatch } from "react-redux";
import { setUserDetails } from "../store/userSlice";

const Login = () => {
  const [data, setData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  // const [rememberMe, setRememberMe] = useState(false); // ĐÃ LOẠI BỎ

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Đã loại bỏ useEffect để đọc localStorage cho rememberMe

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((preve) => ({ ...preve, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!data.email || !data.password) return;

    try {
      setLoading(true);

      const response = await Axios({
        ...SummaryApi.login,
        data,
      });

      const resData = response?.data;

      if (resData.error) {
        toast.error(resData.message);
        return;
      }

      if (resData.success && resData.data) {
        toast.success(resData.message);

        const { accesstoken } = resData.data;

        // 1. Lưu accessToken
        localStorage.setItem("accessToken", accesstoken);

        // 2. Lấy chi tiết user
        const userDetails = await fetchUserDetails();

        // 3. FIX LỖI: Dispatch đúng object user (userDetails.data.data) vào Redux store
        dispatch(setUserDetails(userDetails.data.data));

        // 4. Loại bỏ hoàn toàn logic lưu/xóa refreshToken và email
        localStorage.removeItem("refreshToken"); // Đảm bảo xóa nếu có từ trước
        localStorage.removeItem("email"); // Đảm bảo xóa nếu có từ trước

        // Reset state
        setData({ email: data.email, password: "" }); // Vẫn giữ email để tiện nhập lại nếu có lỗi

        // Điều hướng về trang chủ
        navigate("/");
      }
    } catch (error) {
      toast.dismiss();
      AxiosToastError(error);
    } finally {
      setLoading(false);
    }
  };

  const valideValue = data.email && data.password;

  return (
    <div className="min-h-screen bg-red-50 flex flex-col items-center justify-center px-4 py-12">
      <Header />

      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md mt-10">
        <div className="flex items-center gap-2 mb-6 justify-center text-red-500">
          <h2 className="text-2xl font-bold uppercase">Đăng nhập</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              type="text"
              id="email"
              name="email"
              value={data.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="Nhập email của bạn"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Mật khẩu
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              value={data.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 pr-10"
              placeholder="Nhập mật khẩu"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-11 right-3 flex items-center text-gray-400 hover:text-gray-700 focus:outline-none"
            >
              {showPassword ? (
                <FaRegEye size={20} />
              ) : (
                <FaRegEyeSlash size={20} />
              )}
            </button>
          </div>

          {/* ĐÃ LOẠI BỎ logic Remember + Forgot, chỉ giữ lại Forgot */}
          <div className="flex items-center justify-end">
            <Link
              to="/quen-mat-khau"
              className="text-sm text-red-500 hover:underline"
            >
              Quên mật khẩu?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={!valideValue || loading}
            className={`${
              valideValue
                ? "bg-red-500 hover:bg-red-600"
                : "bg-gray-400 cursor-not-allowed"
            } w-full text-white font-semibold py-2 px-4 rounded-lg transition duration-200 flex items-center justify-center`}
          >
            {loading ? (
              <>
                <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5 mr-2"></span>
                Đang đăng nhập...
              </>
            ) : (
              "Đăng nhập"
            )}
          </button>

          {/* Google Login */}
          <button
            type="button"
            onClick={() => toast("Chức năng chưa phát triển!")}
            className="w-full mt-4 flex items-center justify-center bg-white border border-gray-300 hover:shadow-md transition-shadow py-2 rounded"
          >
            <img src={google} alt="Google logo" className="w-5 h-5 mr-2" />
            <span className="text-gray-700 font-medium">
              Đăng nhập bằng Google
            </span>
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Bạn chưa có tài khoản?{" "}
          <Link to="/dang-ky" className="text-red-500 hover:underline">
            Đăng ký
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
