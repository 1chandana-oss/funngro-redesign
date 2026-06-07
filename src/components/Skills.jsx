function Skills() {
  const skills = [
    {
      title: "Web Development",
      description:
        "Build websites and web applications for real companies.",
      icon: "💻",
    },
    {
      title: "UI/UX Design",
      description:
        "Design beautiful and user-friendly interfaces.",
      icon: "🎨",
    },
    {
      title: "Content Writing",
      description:
        "Create blogs, articles and marketing content.",
      icon: "✍️",
    },
    {
      title: "Social Media",
      description:
        "Manage and grow social media accounts.",
      icon: "📱",
    },
    {
      title: "Research",
      description:
        "Help companies with market research and analysis.",
      icon: "📊",
    },
    {
      title: "Video Editing",
      description:
        "Create engaging videos for brands and creators.",
      icon: "🎬",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-24">
      <h2 className="text-5xl font-bold text-center mb-4">
        Popular Skills
      </h2>

      <p className="text-center text-slate-400 mb-12">
        Learn in-demand skills and earn while building your portfolio.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="glass p-8 rounded-3xl hover:scale-105 transition duration-300"
          >
            <div className="text-5xl mb-4">
              {skill.icon}
            </div>

            <h3 className="text-2xl font-semibold mb-3">
              {skill.title}
            </h3>

            <p className="text-slate-400">
              {skill.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;