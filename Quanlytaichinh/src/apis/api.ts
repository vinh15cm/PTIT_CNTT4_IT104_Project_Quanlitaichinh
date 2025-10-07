/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";

const api = axios.create({
baseURL: "http://localhost:8080", // JSON Server mặc định không có /api
headers: { "Content-Type": "application/json" },
});

// Đăng nhập bằng cách tìm user trùng username & password
export const login = async (username: string, password: string) => {
const res = await api.get(`/users?username=${username}&password=${password}`);
if (res.data.length > 0) {
// Giả lập token (vì JSON Server không tự tạo được)
return { data: { token: "fake-jwt-token", user: res.data[0] } };
} else {
throw { response: { data: { message: "Sai tài khoản hoặc mật khẩu" } } };
}
};

// Đăng ký tài khoản mới
export const register = async (username: string, password: string) => {
const res = await api.post("/users", { username, password });
return res.data;
};

export default api;