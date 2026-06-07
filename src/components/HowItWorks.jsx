import { motion } from "framer-motion";

function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Create Your Account",
      description:
        "Sign up in minutes, complete your profile, and showcase your skills to companies.",
    },
    {
      number: "02",
      title: "Apply for Projects",
      description:
        "Browse exciting projects in content writing, design, development, marketing, and more.",
    },
    {
      number: "03",
      title: "Get Paid & Grow",
      description:
        "Complete projects successfully, earn money, build your portfolio, and unlock bigger opportunities.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <div className="mb-16">

        <p className="text-green-400 uppercase tracking-[8px] mb-6">
          HOW IT WORKS
        </p>

        <h2 className="text-5xl md:text-7xl font-bold leading-tight">
          Get started in{" "}
          <span className="gradient-text">
            3 simple steps
          </span>
        </h2>

        <p className="text-slate-400 mt-8 text-xl max-w-3xl">
          Start earning, building your portfolio and gaining
          real-world experience before your first full-time job.
        </p>

      </div>

      <div className="grid md:grid-cols-3 gap-8">

        {steps.map((step, index) => (
          <motion.div
            key={index}
            className="glass p-10 rounded-3xl min-h-[320px]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.2,
            }}
            viewport={{ once: true }}
          >
            <p className="text-green-400 text-3xl font-bold mb-10">
              {step.number}
            </p>

            <h3 className="text-3xl font-bold mb-6">
              {step.title}
            </h3>

            <p className="text-slate-400 text-lg leading-relaxed">
              {step.description}
            </p>
          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default HowItWorks;