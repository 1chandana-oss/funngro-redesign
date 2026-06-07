function FeaturedOn() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-12">
      <div className="glass rounded-3xl p-10 text-center">

        <p className="text-slate-400 uppercase tracking-widest mb-4">
          Featured On
        </p>

        <h2 className="text-4xl md:text-5xl font-bold">
          As Seen on
          <span className="gradient-text">
            {" "}Shark Tank India
          </span>
        </h2>

        <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
          Funngro gained national recognition after appearing on
          Shark Tank India, showcasing its mission of helping
          teenagers earn, learn and grow through real-world work opportunities.
        </p>

        <div className="mt-8 flex justify-center items-center gap-4">
          <div className="bg-green-500 px-4 py-2 rounded-full text-black font-semibold">
            Featured Startup
          </div>

          <div className="bg-blue-500 px-4 py-2 rounded-full text-white font-semibold">
            Trusted by Students
          </div>
        </div>

      </div>
    </section>
  );
}

export default FeaturedOn;