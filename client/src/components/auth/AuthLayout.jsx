import { Link } from "react-router-dom";
import {
  SearchCheck,
  ShieldCheck,
  BellRing,
  ArrowLeft,
} from "lucide-react";

const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 flex items-center justify-center px-6 py-10">
      <div className="grid lg:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden max-w-6xl w-full">

        {/* Left Panel */}
        <div className="hidden lg:flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white p-14">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <SearchCheck size={42} />
            <Link to="/" className="text-4xl font-bold tracking-wide">
              FindIT
            </Link>
          </div>

          {/* Heading */}
          <div className="mt-14">
            <h2 className="text-4xl font-bold leading-tight">
              Find what
              <br />
              matters.
            </h2>

            <p className="mt-6 text-slate-300 leading-8 text-lg">
              A secure campus lost & found platform that helps students
              reconnect with their belongings quickly and easily.
            </p>
          </div>

          {/* Features */}
          <div className="mt-12 space-y-6">

            <div className="flex items-center gap-4">
              <ShieldCheck size={24} className="text-green-400" />
              <span className="text-slate-100">
                Secure student authentication
              </span>
            </div>

            <div className="flex items-center gap-4">
              <SearchCheck size={24} className="text-blue-300" />
              <span className="text-slate-100">
                Report lost & found items with ease
              </span>
            </div>

            <div className="flex items-center gap-4">
              <BellRing size={24} className="text-yellow-300" />
              <span className="text-slate-100">
                Track claims and recovery updates
              </span>
            </div>

          </div>

          {/* Footer */}
          <div className="mt-auto pt-16">
            <div className="border-t border-slate-600 pt-6">
              <p className="text-slate-400 italic text-sm">
                "Helping every lost item find its way home."
              </p>
            </div>
          </div>

        </div>
      
        {/* Right Panel */}
        <div className="p-10 lg:p-14 flex flex-col justify-center">
 <Link
  to="/"
  className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 w-fit transition-colors"
>
  <ArrowLeft size={18} />
  Back
</Link>
          <h1 className="text-4xl font-bold text-slate-800">
            {title}
          </h1>

          <p className="text-slate-500 mt-3 mb-8 text-lg">
            {subtitle}
          </p>

          {children}

        </div>
      </div>
    </div>
  );
};

export default AuthLayout;