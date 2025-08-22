import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        alert("Login successful ✅");
        navigate("/dashboard"); // redirect to dashboard
      } else {
        alert(data.msg || "Login failed ❌");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <div className="w-full h-full border-4 border-blue-600 rounded-xl flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md flex flex-col gap-4"
        >
          <div className="flex flex-col items-center mb-4">
            <div className="bg-blue-600 rounded-full p-3 mb-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm2 6a6 6 0 10-12 0h12z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-blue-700">Military Asset Login</h2>
            <p className="text-gray-500 text-sm text-center mt-1">
              Please enter your credentials to access your dashboard.
            </p>
            <button
              type="button"
              className="mt-3 text-blue-600 hover:underline text-sm font-semibold"
              onClick={() => navigate('/register')}
            >
              New user? Register here
            </button>
          </div>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mb-2 p-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-2 p-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            required
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white p-3 rounded-lg font-semibold shadow hover:from-blue-700 hover:to-blue-800 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}