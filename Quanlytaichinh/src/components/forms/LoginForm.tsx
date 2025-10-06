/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Reset lỗi cũ
    setError("");

    // 1️⃣ Kiểm tra bỏ trống
    if (!username.trim() || !password.trim()) {
      setError("Please enter your username and password.");
      return;
    }

    // 2️⃣ Giả lập đăng nhập (bạn có thể thay bằng API thật)
    const validUser = "QuochaiTeacher";
    const validPass = "123456";

    const storedUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const user = storedUsers.find(
      (u: any) => u.username === username && u.password === password
    );

    if (user) {
      navigate("/dashboard");
    } else {
      setError("Incorrect account or password");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 ">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">
            Financial <span className="text-indigo-600">Manager</span>
          </h1>
          <p className="text-gray-600">Please sign in</p>

          {error && <p className="text-red-600 font-semibold mt-2">{error}</p>}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Please enter your username ..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={`w-full px-4 py-3 bg-gray-100 border ${
                error && !username.trim() ? "border-red-500" : "border-gray-200"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition`}
            />
            {error && !username.trim() && (
              <p className="text-red-500 text-sm mt-1">
                Please enter your username ...
              </p>
            )}
          </div>

          <div>
            <input
              type="password"
              placeholder="Please enter your password ..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-3 bg-gray-100 border ${
                error && !password.trim() ? "border-red-500" : "border-gray-200"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition`}
            />
            {error && !password.trim() && (
              <p className="text-red-500 text-sm mt-1">
                Please enter your password ...
              </p>
            )}
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="mr-2 w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <span className="text-gray-700">Remember me</span>
            </label>
            <div className="text-gray-600">
              Don't have an account,{" "}
              <a
                href="./RegisterForm.tsx"
                className="text-indigo-600 hover:underline"
              >
                click here !
              </a>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition"
          >
            Sign in
          </button>
        </form>

        <div className="text-center mt-8 text-sm text-gray-500">
          © 2025 - Rikkei Education
        </div>
      </div>
    </div>
  );
}
