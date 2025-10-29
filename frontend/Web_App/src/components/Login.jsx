import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    try {
      const res = await fetch("http://127.0.0.1:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        Accept: "application/json",
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors(
          data.errors || { loginError: ["Invalid email or password."] }
        );
        return;
      }

      if (data.access_token) {
        localStorage.setItem("token", data.access_token);
        navigate("/home");
      } else {
        setErrors({ loginError: ["Invalid response from server."] });
      }
    } catch (err) {
      console.error("Login error:", err);
      setErrors({
        loginError: [err.message || "An unexpected error occurred."],
      });
    }
  };

  return (
    <div className="flex justify-center items-center h-screen flex-col bg-linear-to-b from-yellow-400 to-black text-white">
      <div className="bg-neutral-800 rounded-lg p-5 py-10 shadow-lg">
        <h1 className="text-2xl font-semibold text-white text-center mb-10">
          Log in to your account
        </h1>

        <form className="flex flex-col gap-4 mt-4 w-64" onSubmit={handleSubmit}>
          <input
            className="border-b border-neutral-400 px-2 py-2 text-sm text-white bg-transparent focus:outline-none focus:border-b-2 focus:border-white"
            type="email"
            value={email}
            placeholder="example@gmail.com"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="border-b border-neutral-400 px-2 py-2 text-sm text-white bg-transparent focus:outline-none focus:border-b-2 focus:border-white"
            type="password"
            value={password}
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          {errors.loginError && (
            <p className="text-red-500 text-xs">{errors.loginError[0]}</p>
          )}

          <button
            className="mt-5 bg-yellow-500 text-white py-2 rounded-full font-semibold hover:bg-yellow-600 transition-colors cursor-pointer"
            type="submit"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
