import { Link } from "react-router-dom";
import { ShieldCheck, Zap, Users } from "lucide-react";

const HeroContent = () => {
  return (
    <div>
      {/* Badge */}
      <span className="inline-flex items-center px-4 py-2 rounded-full bg-slate-100 text-slate-600 font-medium">
        Trusted Campus Lost & Found
      </span>

      {/* Heading */}
      <h1 className="mt-4 text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
        Lost Something?
        <br />
        <span className="text-slate-600">
          We'll Help You Find It Again.
        </span>
      </h1>

      {/* Description */}
      <p className="mt-5 text-lg text-gray-600 leading-8 max-w-xl">
        ReUnite with What Matters The Most.....
      </p>

      {/* Trust Indicators */}
      <div className="flex flex-wrap gap-6 mt-8 text-gray-700">

        <div className="flex items-center gap-2">
          <ShieldCheck className="text-slate-600" size={20} />
          <span>Campus Verified</span>
        </div>

        <div className="flex items-center gap-2">
          <Zap className="text-slate-600" size={20} />
          <span>Quick Recovery</span>
        </div>

        <div className="flex items-center gap-2">
          <Users className="text-slate-600" size={20} />
          <span>Community Driven</span>
        </div>

      </div>

      {/* Buttons */}
      <div className="flex flex-wrap gap-5 mt-10">

        <Link
          to="/login"
          className="bg-slate-600 hover:bg-slate-700 text-white px-8 py-4 rounded-xl font-semibold transition duration-300 shadow-lg shadow-slate-200"
        >
          Browse Items
        </Link>

        <Link
          to="/login"
          className="border border-slate-300 bg-white hover:bg-slate-50 px-8 py-4 rounded-xl font-semibold transition"
        >
          Report Item
        </Link>

      </div>
    </div>
  );
};

export default HeroContent;