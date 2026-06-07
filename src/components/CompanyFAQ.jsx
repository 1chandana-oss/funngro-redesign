import { useState } from "react";

function CompanyFAQ() {
  const faqs = [
    {
      question: "Why should companies hire teen talent?",
      answer:
        "Teen talent brings fresh ideas, digital-first thinking, creativity, and cost-effective solutions for modern businesses.",
    },
    {
      question: "What kind of projects can I post?",
      answer:
        "You can post projects related to web development, graphic design, social media management, content writing, research, marketing, video editing, and more.",
    },
    {
      question: "How are students verified?",
      answer:
        "Students create detailed profiles showcasing their skills, projects, and achievements. Companies can review portfolios before hiring.",
    },
    {
      question: "How long does it take to find talent?",
      answer:
        "Most companies receive suitable applications within a few days of posting their project.",
    },
    {
      question: "Can I hire students for remote work?",
      answer:
        "Yes. Most projects on the platform are completed remotely, making collaboration easy and flexible.",
    },
    {
      question: "What if I'm not satisfied with the work?",
      answer:
        "Companies can communicate directly with students, request revisions, and ensure project expectations are met before completion.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(
      activeIndex === index ? null : index
    );
  };

  return (
    <section className="max-w-5xl mx-auto px-8 py-24">

      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold">
          Frequently Asked Questions
        </h2>

        <p className="text-slate-400 mt-4">
          Everything companies need to know before hiring.
        </p>
      </div>

      <div className="space-y-5">

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="glass rounded-2xl overflow-hidden"
          >

            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center p-6 text-left"
            >
              <span className="font-semibold text-lg">
                {faq.question}
              </span>

              <span className="text-2xl">
                {activeIndex === index
                  ? "−"
                  : "+"}
              </span>
            </button>

            {activeIndex === index && (
              <div className="px-6 pb-6 text-slate-300">
                {faq.answer}
              </div>
            )}

          </div>
        ))}

      </div>

    </section>
  );
}

export default CompanyFAQ;