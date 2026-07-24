import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { login } from "../../services/authService";

const LoginForm = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.email || !formData.password) {
    alert("Please fill all fields.");
    return;
  }

  try {
    setLoading(true);

  const result = await login(formData);

  console.log(result);

alert(result.message);

localStorage.setItem("token", result.token);

  navigate("/dashboard");
  } catch (error) {
    alert(error.response?.data?.message || "Login failed.");
  } finally {
    setLoading(false);
  }
};
  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>

        <div className="relative">
          <Mail
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
           type="email"
           name="email"
           value={formData.email}
           onChange={handleChange}
           autoComplete="email"
           placeholder="Enter your email"
           className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200 transition"
            />
        </div>
      </div>

      {/* Password */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Password
        </label>

        <div className="relative">
          <Lock
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
           type={showPassword ? "text" : "password"}
           name="password"
           value={formData.password}
           onChange={handleChange}
           autoComplete="current-password"
           placeholder="Enter your password"
            className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-12 outline-none focus:border-slate-500 focus:ring-2 focus:ring-pink-200 transition"
           />          

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>

      {/* Forgot Password */}
      <div className="flex justify-end">
        <button
          type="button"
          className="text-sm text-slate-600 hover:underline"
        >
          Forgot Password?
        </button>
      </div>

       <button
        type="submit"
        disabled={loading}
        className="w-full bg-slate-600 hover:bg-slate-700 disabled:bg-slate-300 text-white py-3 rounded-xl font-semibold transition"
        >
  {loading ? "Logging In..." : "Login"}
</button>

      {/* Register */}
      <p className="text-center text-gray-600">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="text-slate-600 font-semibold hover:underline"
        >
          Register
        </Link>
      </p>

    </form>
  );
};

export default LoginForm;