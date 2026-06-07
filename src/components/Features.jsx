import { motion } from "framer-motion";

function Features() {
  const features = [
    {
      icon: "🚀",
      title: "Build Real Experience",
      description:
        "Work on live projects from real companies and gain industry exposure.",
    },
    {
      icon: "💰",
      title: "Earn While Learning",
      description:
        "Get paid for your skills while continuing your studies.",
    },
    {
      icon: "📚",
      title: "Learn In-Demand Skills",
      description:
        "Develop practical skills that companies are actively looking for.",
    },
    {
      icon: "🌎",
      title: "Work From Anywhere",
      description:
        "Complete projects remotely from the comfort of your home.",
    },
    {
      icon: "🏆",
      title: "Build Your Portfolio",
      description:
        "Create a strong portfolio that helps with internships and jobs.",
    },
    {
      icon: "🤝",
      title: "Connect With Companies",
      description:
        "Network with startups and businesses across different industries.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-24">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold">
          Why Students Love Funngro
        </h2>

        <p className="text-slate-400 mt-4">
          Everything you need to start your professional journey.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="glass p-8 rounded-3xl"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
            viewport={{ once: true }}
          >
            <div className="text-5xl mb-4">
              {feature.icon}
            </div>

            <h3 className="text-2xl font-semibold mb-4">
              {feature.title}
            </h3>

            <p className="text-slate-400">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Features;