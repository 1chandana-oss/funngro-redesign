import { useState } from "react";

function FAQ() {
  const faqs = [
    {
      question: "Who can join Funngro?",
      answer:
        "Any student interested in learning new skills and working on real projects can join.",
    },
    {
      question: "How do I get paid?",
      answer:
        "Payments are securely processed after project completion and approval.",
    },
    {
      question: "Do I need prior experience?",
      answer:
        "No. Many beginner-friendly projects are available to help you start building experience.",
    },
    {
      question: "Is Funngro safe?",
      answer:
        "Yes. Companies are verified and communication is monitored to ensure student safety.",
    },
    {
      question: "Can I work remotely?",
      answer:
        "Yes. Most projects can be completed from home using a laptop or smartphone.",
    },
  ];

  const [active, setActive] = useState(null);

  const toggleFAQ = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="max-w-5xl mx-auto px-8 py-24">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold">
          Frequently Asked Questions
        </h2>

        <p className="text-slate-400 mt-4">
          Everything you need to know before getting started.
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
                {active === index ? "−" : "+"}
              </span>
            </button>

            {active === index && (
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

export default FAQ;