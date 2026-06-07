function CompanyBenefits() {

  const benefits = [
    {
      icon:"💡",
      title:"Fresh Ideas"
    },
    {
      icon:"⚡",
      title:"Fast Learning"
    },
    {
      icon:"💰",
      title:"Cost Effective"
    },
    {
      icon:"🌎",
      title:"Remote Ready"
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <h2 className="text-5xl font-bold text-center mb-12">
        Why Companies Choose Us
      </h2>

      <div className="grid md:grid-cols-4 gap-6">

        {benefits.map((item,index)=>(
          <div
            key={index}
            className="glass p-8 rounded-3xl text-center"
          >
            <div className="text-5xl">
              {item.icon}
            </div>

            <h3 className="mt-4 text-xl font-semibold">
              {item.title}
            </h3>

          </div>
        ))}

      </div>

    </section>
  );
}

export default CompanyBenefits;