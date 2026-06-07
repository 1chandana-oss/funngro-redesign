function Opportunities() {
  const jobs = [
    {
      title: "Web Developer",
      pay: "₹5,000 - ₹15,000",
    },
    {
      title: "Content Writer",
      pay: "₹3,000 - ₹8,000",
    },
    {
      title: "Social Media Manager",
      pay: "₹4,000 - ₹10,000",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-24">
      <h2 className="text-5xl font-bold text-center mb-12">
        Featured Opportunities
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {jobs.map((job, index) => (
          <div
            key={index}
            className="glass p-8 rounded-3xl"
          >
            <h3 className="text-2xl font-bold">
              {job.title}
            </h3>

            <p className="text-green-400 mt-4">
              {job.pay}
            </p>

            <button className="mt-6 bg-green-500 px-5 py-2 rounded-xl">
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Opportunities;