import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero-bg relative overflow-hidden">

      {/* Background Glow */}

      <div className="absolute top-0 left-0 w-96 h-96 bg-green-500/10 blur-[140px] rounded-full"></div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[140px] rounded-full"></div>

      {/* Content */}

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-24">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.7,
            }}
          >

            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-6">

              <span className="text-green-400">
                🚀
              </span>

              <span className="text-sm text-green-300">
                Featured on Shark Tank India
              </span>

            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">

              Earn Your First

              <span className="gradient-text">
                {" "}Income
              </span>

              <br />

              Before Your First Job

            </h1>

            <p className="text-slate-400 text-lg mt-8 max-w-xl">
              Join thousands of students gaining real-world experience,
              building portfolios, and earning money through exciting
              projects from leading companies.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <button className="bg-green-500 hover:bg-green-600 text-black font-semibold px-8 py-4 rounded-xl transition">
                Start Earning →
              </button>

              <button className="border border-slate-600 hover:border-green-400 px-8 py-4 rounded-xl transition">
                Explore Projects
              </button>

            </div>

            <div className="flex gap-8 mt-10">

              <div>
                <h3 className="text-3xl font-bold text-green-400">
                  50L+
                </h3>

                <p className="text-slate-400">
                  Students
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-green-400">
                  10K+
                </h3>

                <p className="text-slate-400">
                  Projects
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-green-400">
                  500+
                </h3>

                <p className="text-slate-400">
                  Companies
                </p>
              </div>

            </div>

          </motion.div>

          {/* Right Side */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.7,
            }}
            className="relative"
          >

            <div className="glass p-8 rounded-3xl">

              <div className="text-7xl text-center">
                👩‍💻
              </div>

              <h3 className="text-3xl font-bold text-center mt-6">
                Work With Real Companies
              </h3>

              <p className="text-slate-400 text-center mt-4">
                Build your skills through real-world projects,
                internships and freelance opportunities.
              </p>

            </div>

            {/* Floating Cards */}

            <div className="absolute -top-6 -left-6 glass px-5 py-3 rounded-2xl">
              💰 Earn ₹10,000+
            </div>

            <div className="absolute -bottom-6 -right-6 glass px-5 py-3 rounded-2xl">
              ⭐ Build Portfolio
            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default Hero;