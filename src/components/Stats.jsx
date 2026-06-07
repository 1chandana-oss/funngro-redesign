import Counter from "./Counter";
function Stats() {
  const stats = [
    {
      number: 7000000,
      suffix: "+",
      label: "Users"
    },
    {
      number: 1000,
      suffix: "+",
      label: "Live Projects"
    },
    {
      number: 5000,
      suffix: "+",
      label: "Real Companies"
    },
    {
      number: 12,
      suffix: "+",
      label: "Work Categories"
    },
    {
      number: 4.2,
      suffix: "★",
      label: "Rating"
    }
  ];
  return (
    <section className="max-w-6xl mx-auto py-20 px-8">

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {stats.map((item, index) => (
          <div
            key={index}
            className="
glass
rounded-2xl
p-6
text-center
transition-all
duration-300
hover:-translate-y-2
hover:border-green-400/30
hover:shadow-[0_0_25px_rgba(74,222,128,0.15)]
"
          >
            <h2 className="text-4xl font-bold text-green-400">
              <Counter end={item.number} />
              {item.suffix}
            </h2>

            <p className="text-slate-400 mt-2">
              {item.label}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Stats;