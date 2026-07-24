import { PlusCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="border-y border-slate-200 bg-slate-50">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex items-center justify-between py-10">
          {/* Left */}
          <div>
            <h1 className="text-[24px] font-bold text-slate-900 leading-tight tracking-[-0.02em]">
              Lost something or found something?
            </h1>

            <p className="mt-2 text-[15px] text-slate-500">
              Report it here and help reunite items with their owners.
            </p>
          </div>

          {/* Right */}
          <button
            onClick={() => navigate("/report")}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 transition text-white text-[15px] font-semibold px-8 py-3 rounded-xl"
          >
            <PlusCircle size={18} />
            Report Item
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;