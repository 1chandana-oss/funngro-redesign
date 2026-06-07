import { motion } from "framer-motion";

function Testimonials() {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Content Writer",
      earning: "Earned ₹45,000",
      review:
        "Funngro helped me gain real-world experience while still in school. I improved my writing skills and earned my first income.",
      image: "👩",
    },
    {
      name: "Rahul Verma",
      role: "Web Developer",
      earning: "Earned ₹60,000",
      review:
        "Working with startups gave me confidence and practical experience. It also strengthened my portfolio for internships.",
      image: "👨",
    },
    {
      name: "Ananya Singh",
      role: "Social Media Manager",
      earning: "Earned ₹35,000",
      review:
        "The platform is easy to use and the projects are exciting. I learned communication and marketing skills while earning.",
      image: "👩‍💼",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-24">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold">
          Student Success Stories
        </h2>

        <p className="text-slate-400 mt-4">
          Thousands of students are already earning,
          learning and building their future.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            className="glass p-8 rounded-3xl"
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
            <div className="text-5xl mb-4">
              {item.image}
            </div>

            <h3 className="text-2xl font-bold">
              {item.name}
            </h3>

            <p className="text-green-400 mt-1">
              {item.role}
            </p>

            <p className="text-blue-400 mt-2 font-semibold">
              {item.earning}
            </p>

            <div className="mt-4 text-yellow-400">
              ⭐⭐⭐⭐⭐
            </div>

            <p className="text-slate-300 mt-4 leading-relaxed">
              "{item.review}"
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;