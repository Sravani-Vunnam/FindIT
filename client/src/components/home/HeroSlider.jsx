import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

import hero1 from "../../assets/hero/hero1.jpg";
import hero2 from "../../assets/hero/hero2.jpg";
import hero3 from "../../assets/hero/hero3.jpg";
import hero4 from "../../assets/hero/hero4.jpg";

const images = [hero1, hero2, hero3, hero4];
const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);
 
  return (
  <div className="relative w-full max-w-xl h-[500px] rounded-[32px] overflow-hidden shadow-2xl border border-slate-100">

    {/* Main Image */}
    <img
      src={images[current]}
      alt="Hero"
      className="w-full h-full object-cover transition-all duration-700"
    />

    {/* ⭐ Floating Card 1 */}
    <div className="absolute top-5 left-5 bg-white rounded-2xl shadow-lg px-4 py-3 float">
      <p className="text-sm text-gray-500">Items Returned</p>
      <h3 className="text-2xl font-bold text-slate-600">30+</h3>
    </div>

    {/* ⭐ Floating Card 2 */}
    <div className="absolute top-24 -right-4 bg-slate-600 text-white rounded-2xl shadow-xl px-5 py-4 float">
      <p className="text-sm">Community</p>
      <h3 className="text-xl font-bold">500+ Students</h3>
    </div>

    {/* Bottom Overlay */}
    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6">

      <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md rounded-full px-4 py-2">
        <CheckCircle2
          className="text-green-500"
          size={18}
        />
        <span className="text-sm font-semibold text-gray-800">
          Successfully Returned
        </span>
      </div>

    </div>

    {/* Slider Dots */}
    <div className="absolute bottom-6 right-6 flex gap-2">
      {images.map((_, index) => (
        <button
          key={index}
          onClick={() => setCurrent(index)}
          className={`h-3 w-3 rounded-full transition-all duration-300 ${
            current === index
              ? "bg-slate-600 w-8"
              : "bg-white"
          }`}
        />
      ))}
    </div>

  </div>
);
  
};

export default HeroSlider;