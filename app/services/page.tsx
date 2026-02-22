export default function Services() {
  return (
    <main className="bg-black text-white min-h-screen px-6 py-32">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-5xl font-bold mb-16">Services & Pricing</h1>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 border border-white/10 rounded-2xl bg-zinc-900">
            <h3 className="text-2xl font-semibold mb-4">Standard</h3>
            <p className="text-4xl font-bold mb-6">€20</p>
            <p className="text-gray-400">Edge restore + hollow selection</p>
          </div>

          <div className="p-8 border border-cyan-400 rounded-2xl bg-zinc-800">
            <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
              Performance
            </h3>
            <p className="text-4xl font-bold mb-6">€28</p>
            <p className="text-gray-400">Extra finishing + precision tuning</p>
          </div>

          <div className="p-8 border border-white/10 rounded-2xl bg-zinc-900">
            <h3 className="text-2xl font-semibold mb-4">Edge Reset</h3>
            <p className="text-4xl font-bold mb-6">€38</p>
            <p className="text-gray-400">Full correction & rebuild</p>
          </div>
        </div>
      </div>
    </main>
  );
}
