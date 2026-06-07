import { motion } from "framer-motion";

function Services() {
  const services = [
    {
      icon: "💻",
      title: "Web Development",
      description:
        "Landing pages, React applications, business websites and e-commerce solutions.",
    },
    {
      icon: "🎨",
      title: "Graphic Design",
      description:
        "Logos, social media creatives, brand identity, presentations and marketing assets.",
    },
    {
      icon: "✍️",
      title: "Content Writing",
      description:
        "SEO blogs, product descriptions, website content and marketing copy.",
    },
    {
      icon: "🎬",
      title: "Video Editing",
      description:
        "YouTube videos, reels, promotional content and short-form videos.",
    },
    {
      icon: "📱",
      title: "Social Media",
      description:
        "Content planning, audience engagement, growth strategies and campaigns.",
    },
    {
      icon: "📊",
      title: "Market Research",
      description:
        "Competitor analysis, customer surveys, data collection and insights.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      {/* Heading */}

      <div className="text-center mb-16">

        <h2 className="text-5xl md:text-6xl font-bold">
          What Our
          <span className="gradient-text">
            {" "}Talent Delivers
          </span>
        </h2>

        <p className="text-slate-400 mt-6 text-lg max-w-3xl mx-auto">
          From web development to content creation,
          hire skilled teen talent for projects that
          help your business grow faster.
        </p>

      </div>

      {/* Cards */}
<div className="grid md:grid-cols-3 gap-8">

  {services.map((service, index) => (
    <motion.div
      key={index}
      className="
        glass
        p-8
        rounded-3xl
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-green-400/30
        hover:shadow-[0_0_25px_rgba(74,222,128,0.15)]
      "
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
      whileHover={{
        y: -8,
      }}
    >
      <div className="text-5xl mb-6">
        {service.icon}
      </div>

      <h3 className="text-2xl font-bold mb-4">
        {service.title}
      </h3>

      <p className="text-slate-400 leading-relaxed">
        {service.description}
      </p>
    </motion.div>
  ))}

</div>
    </section>
  );
}

export default Services;