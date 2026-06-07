function Pricing() {

  const plans = [
    {
      name:"Starter",
      price:"₹999"
    },
    {
      name:"Growth",
      price:"₹2999"
    },
    {
      name:"Enterprise",
      price:"Custom"
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <h2 className="text-5xl font-bold text-center mb-12">
        Pricing Plans
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {plans.map((plan,index)=>(
          <div
            key={index}
            className="glass p-10 rounded-3xl text-center"
          >
            <h3 className="text-3xl font-bold">
              {plan.name}
            </h3>

            <p className="text-4xl text-green-400 mt-6">
              {plan.price}
            </p>

            <button className="bg-green-500 px-6 py-3 rounded-xl mt-8">
              Choose Plan
            </button>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Pricing;