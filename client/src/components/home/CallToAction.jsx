import { Link } from "react-router-dom";

const CallToAction = () => {
  return (
    <section className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-8">
        <div className="rounded-[40px] bg-gradient-to-r from-pink-500 to-pink-600 text-white px-10 py-20 text-center shadow-2xl">

          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to Find What You've Lost?
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-lg text-pink-100">
            Join your campus community and make reporting, searching,
            and recovering lost belongings simple and secure.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">

            <Link
              to="/login"
              className="bg-white text-pink-600 px-8 py-4 rounded-xl font-semibold hover:bg-pink-100 transition"
            >
              Report an Item
            </Link>

            <Link
              to="/dashboard"
              className="border border-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-pink-600 transition"
            >
              Browse Items
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
};

export default CallToAction;