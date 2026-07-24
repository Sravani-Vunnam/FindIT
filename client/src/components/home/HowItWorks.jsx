import {
  ClipboardPlus,
  Search,
  Handshake,
} from "lucide-react";

const steps = [
  {
    icon: <ClipboardPlus size={42} className="text-slate-600" />,
    title: "Report an Item",
    description:
      "Quickly report a lost or found item with details and photos.",
  },
  {
    icon: <Search size={42} className="text-slate-600" />,
    title: "Browse Listings",
    description:
      "Explore recently reported lost and found items across campus.",
  },
  {
    icon: <Handshake size={42} className="text-slate-600" />,
    title: "Claim & Reunite",
    description:
      "Verify ownership and safely reconnect with your belongings.",
  },
];

const HowItWorks = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}
        <div className="text-center mb-16">

          <span className="text-slate-600 font-semibold uppercase tracking-widest">
            Simple Process
          </span>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            How FindIT Works
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Recovering your belongings has never been easier.
            Follow three simple steps to reconnect with what matters.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {steps.map((step, index) => (

            <div
              key={index}
              className="bg-slate-50 rounded-3xl p-10 text-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >

              <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center mx-auto shadow-md">
                {step.icon}
              </div>

              <h3 className="mt-8 text-2xl font-semibold text-gray-900">
                {step.title}
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                {step.description}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default HowItWorks;