import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../../services/authService";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

const RegisterForm = () => {
  const navigate = useNavigate();

const [showPassword, setShowPassword] = useState(false);
const [showConfirm, setShowConfirm] = useState(false);
const [loading, setLoading] = useState(false);

const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !formData.name ||
    !formData.email ||
    !formData.phone ||
    !formData.password ||
    !formData.confirmPassword
  ) {
    alert("Please fill all fields.");
    return;
  }

  if (formData.password !== formData.confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  try {
    setLoading(true);

    const result = await register({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
    });

    alert(result.message);

    navigate("/login");
  } catch (error) {
    alert(error.response?.data?.message || "Registration failed.");
  } finally {
    setLoading(false);
  }
};

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Full Name
        </label>

        <div className="relative">
          <User
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            type="text"
            placeholder="Enter your full name"
            className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200 transition"
          />
        </div>
      </div>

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
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200 transition"
          />
        </div>
      </div>
{/* Phone Number */}
<div>
  <label className="block text-sm font-medium text-gray-700 mb-2">
    Phone Number
  </label>

  <div className="relative">
    <Phone
      size={18}
      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
    />

    <input
      type="tel"
      name="phone"
      value={formData.phone}
      onChange={handleChange}
      autoComplete="tel"
      placeholder="Enter your phone number"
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
            name="password"
            value={formData.password}
            onChange={handleChange}
            type={showPassword ? "text" : "password"}
            placeholder="Create a password"
            className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-12 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200 transition"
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

      {/* Confirm Password */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Confirm Password
        </label>

        <div className="relative">
          <Lock
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            type={showConfirm ? "text" : "password"}
            placeholder="Confirm your password"
            className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-12 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200 transition"
          />

          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>

      {/* Register Button */}
      <button
        type="submit"
        className="w-full bg-slate-600 hover:bg-slate-700 text-white py-3 rounded-xl font-semibold transition"
      >
        Create Account
      </button>

      {/* Login Link */}
      <p className="text-center text-gray-600">
        Already have an account?{" "}
        <Link
          to="/login"
          className="text-slate-600 font-semibold hover:underline"
        >
          Login
        </Link>
      </p>

    </form>
  );
};

export default RegisterForm;