export const baseURL = "http://localhost:8080";

const SummaryApi = {
  register: {
    url: "api/v1/nguoi-dung/dang-ky",
    method: "post",
  },
  login: {
    url: "api/v1/nguoi-dung/dang-nhap",
    method: "post",
  },
  forgot_password: {
    url: "api/v1/nguoi-dung/quen-mat-khau",
    method: "put",
  },
  forgot_password_otp_verification: {
    url: "api/v1/nguoi-dung/xac-thuc-quen-mat-khau-otp",
    method: "put",
  },
  reset_password: {
    url: "api/v1/nguoi-dung/dat-lai-mat-khau",
    method: "put",
  },
  refreshToken: {
    url: "api/v1/nguoi-dung/lam-moi-token",
    method: "post",
  },
  userDetails: {
    url: "api/v1/nguoi-dung/thong-tin-nguoi-dung",
    method: "get",
  },
  logout: {
    url: "api/v1/nguoi-dung/dang-xuat",
    method: "get",
  },
  uploadProfile: {
    url: "api/v1/nguoi-dung/upload-image",
    method: "put",
  },
  updateUserDetails: {
    url: "api/v1/nguoi-dung/cap-nhat-thong-tin-nguoi-dung",
    method: "put",
  },
};
export default SummaryApi;
