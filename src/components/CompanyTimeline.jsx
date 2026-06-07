function CompanyTimeline() {

  const steps = [
    "Post Project",
    "Match Talent",
    "Collaborate",
    "Receive Delivery"
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <h2 className="text-5xl font-bold text-center mb-16">
        How It Works
      </h2>

      <div className="grid md:grid-cols-4 gap-8">

        {steps.map((step,index)=>(
          <div
            key={index}
            className="glass p-8 rounded-3xl text-center"
          >
            <div className="text-4xl font-bold text-green-400">
              {index+1}
            </div>

            <h3 className="mt-4 text-xl">
              {step}
            </h3>

          </div>
        ))}

      </div>

    </section>
  );
}

export default CompanyTimeline;