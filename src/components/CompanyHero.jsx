import { motion } from "framer-motion";

function CompanyHero() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <div className="grid md:grid-cols-2 gap-12 items-center">

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-6xl font-bold leading-tight">

            Hire Smart

            <span className="gradient-text">
              {" "}Teen Talent
            </span>

          </h1>

          <p className="text-slate-400 mt-6 text-lg">
            Access skilled students for
            development, design, marketing,
            content creation and more.
          </p>

          <div className="flex gap-4 mt-8">
            <button className="bg-green-500 px-6 py-3 rounded-xl">
              Post Project
            </button>

            <button className="border border-slate-600 px-6 py-3 rounded-xl">
              Learn More
            </button>
          </div>
        </motion.div>

        <div className="glass p-10 rounded-3xl">
          <div className="text-6xl">
            🏢
          </div>

          <h3 className="text-3xl font-bold mt-4">
            500+ Companies
          </h3>

          <p className="text-slate-400 mt-3">
            Already working with talented students.
          </p>
        </div>

      </div>

    </section>
  );
}

export default CompanyHero;