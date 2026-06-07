import { motion } from "framer-motion";

function CTA() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <motion.div
        className="glass rounded-3xl p-12 md:p-16 text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >

        <h2 className="text-4xl md:text-6xl font-bold leading-tight">
          Ready to Build Your
          <span className="gradient-text">
            {" "}Dream Team?
          </span>
        </h2>

        <p className="text-slate-400 text-lg mt-6 max-w-3xl mx-auto">
          Connect with talented students,
          get projects completed faster,
          and bring fresh ideas into your business.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-4 mt-10">

          <button className="bg-green-500 hover:bg-green-600 text-black font-semibold px-8 py-4 rounded-xl transition">
            Post a Project
          </button>

          <button className="border border-slate-600 hover:border-green-400 px-8 py-4 rounded-xl transition">
            Book a Demo
          </button>

        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <div>
            <h3 className="text-3xl font-bold text-green-400">
              500+
            </h3>

            <p className="text-slate-400 mt-2">
              Companies
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-green-400">
              10K+
            </h3>

            <p className="text-slate-400 mt-2">
              Projects Completed
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-green-400">
              95%
            </h3>

            <p className="text-slate-400 mt-2">
              Satisfaction Rate
            </p>
          </div>

        </div>

      </motion.div>

    </section>
  );
}

export default CTA;