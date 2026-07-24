import HeroContent from "./HeroContent";
import HeroSlider from "./HeroSlider";

const Hero = () => {
  return (
    <section id="Home" className="bg-gradient-to-br from-indigo-50 via-white to-indigo-100 min-h-[calc(100vh-80px)] flex items-center">
      <div className="max-w-7xl mx-auto w-full px-8 py-10">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          <HeroContent />

          <div className="flex justify-center">
            <HeroSlider />
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;