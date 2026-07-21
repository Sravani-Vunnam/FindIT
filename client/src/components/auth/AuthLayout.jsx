import { Link } from "react-router-dom";

const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-100 flex items-center justify-center px-6 py-10">
      <div className="grid lg:grid-cols-2 bg-white rounded-3xl shadow-xl overflow-hidden max-w-6xl w-full">
        {/* Left */}
        <div className="hidden lg:flex flex-col justify-center bg-pink-600 text-white p-14">
          <Link to="/" className="text-4xl font-bold">
            FindIT
          </Link>

          <h2 className="text-4xl font-bold mt-12">Lost something?</h2>

          <p className="mt-5 text-pink-100 leading-8">
            Report lost items, browse found belongings and reconnect with your
            valuables through the campus community.
          </p>
        </div>

        {/* Right */}
        <div className="p-10 lg:p-14">
          <h1 className="text-4xl font-bold text-gray-800">{title}</h1>

          <p className="text-gray-500 mt-2 mb-8">{subtitle}</p>

          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;