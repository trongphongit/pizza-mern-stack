import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaRegUserCircle } from "react-icons/fa";
import UserProfileAvatarEdit from "./UserProfileAvatarEdit";
import Axios from "../../utils/Axios";
import SummaryApi from "../../common/SummaryApi";
import AxiosToastError from "../../utils/AxiosToastError";
import toast from "react-hot-toast";
import fetchUserDetails from "../../utils/fetchUserDetails";
import { setUserDetails } from "../../store/userSlice";

const ProfileUser = ({ close }) => {
  const user = useSelector((state) => state.user);
  const [openProfileAvatarEdit, setProfileAvatarEdit] = useState(false);
  const [userData, setUserData] = useState({
    name: user.name,
    email: user.email,
    mobile: user.mobile,
  });
  const [loading, setLoading] = useState(false);
  const dispath = useDispatch();

  useEffect(() => {
    setUserData({
      name: user.name,
      email: user.email,
      mobile: user.mobile,
    });
  }, [user]);

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setUserData((preve) => {
      return {
        ...preve,
        [name]: value,
      };
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await Axios({
        ...SummaryApi.updateUserDetails,
        data: userData,
      });

      const { data: responseData } = response;
      if (responseData.success) {
        toast.success(responseData.message);
        const userData = await fetchUserDetails();
        dispath(setUserDetails(userData.data.data));
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      {/**Profile upload and display image */}
      <div className="w-20 h-20 bg-white flex items-center justify-center rounded-full overflow-hidden drop-shadow-sm">
        {user.profile_image ? (
          <img
            alt={user.name}
            src={user.profile_image}
            className="w-full h-full"
          />
        ) : (
          <FaRegUserCircle size={60} />
        )}
      </div>
      <button
        onClick={() => setProfileAvatarEdit(true)}
        className="text-sm min-w-20 border text-primary-200 border-primary-200 hover:border-primary-200 hover:bg-primary-100 px-3 py-1 rounded-full"
      >
        Chỉnh sửa
      </button>
      {openProfileAvatarEdit && (
        <UserProfileAvatarEdit close={() => setProfileAvatarEdit(false)} />
      )}

      {/**name, mobile, email, change password */}
      <form className="my-4 grid gap-4" onSubmit={handleSubmit}>
        <div className="grid">
          <label htmlFor="name">Họ và tên</label>
          <input
            type="text"
            placeholder="Vui lòng nhập tên"
            className="p-2 bg-blue-50 outline-none border focus-within:border-red-200 rounded"
            value={userData.name}
            name="name"
            onChange={handleOnChange}
            required
          />
        </div>
        <div className="grid">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="Vui lòng nhập email"
            className="p-2 bg-blue-50 outline-none border focus-within:border-red-200 rounded"
            value={userData.email}
            name="email"
            onChange={handleOnChange}
            required
          />
        </div>
        <div className="grid">
          <label htmlFor="mobile">Số điện thoại</label>
          <input
            type="text"
            id="mobile"
            placeholder="Vui lòng nhập số điện thoại"
            className="p-2 bg-blue-50 outline-none border focus-within:border-red-200 rounded"
            value={userData.mobile}
            name="mobile"
            onChange={handleOnChange}
            required
          />
        </div>
        <button className="border px-4 py-2 font-semibold hover:bg-primary-100 border-primary-200 text-primary-200 hover:text-neutral-800 rounded">
          {loading ? "Đang cập nhật..." : "Xác nhận thay đổi"}
        </button>
      </form>
    </div>
  );
};

export default ProfileUser;
