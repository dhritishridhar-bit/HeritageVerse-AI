function Hero() {
  return (
    <section className="min-h-[90vh] flex flex-col items-center justify-center bg-black text-white text-center px-6">
      <h1 className="text-6xl font-extrabold leading-tight">
        Experience History,
        <br />
        <span className="text-orange-500">Don't Just Read It.</span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-gray-300">
        Explore India's cultural heritage through immersive virtual tours,
        AI-powered storytelling, and interactive historical experiences.
      </p>

      <div className="mt-10 flex gap-6">
        <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-xl font-semibold transition">
          Explore Now
        </button>

        <button className="border border-orange-500 px-6 py-3 rounded-xl hover:bg-orange-500 transition">
          Watch Demo
        </button>
      </div>
    </section>
  );
}

export default Hero;