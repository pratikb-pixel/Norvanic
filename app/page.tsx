export default function Home() {
  return (
    <main className="min-h-screen bg-[#07111F] text-white">
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="inline-block border border-yellow-700/40 rounded-full px-4 py-2 mb-6">
          AI Risk • Technology Risk • Cyber Resilience
        </div>
        <h1 className="text-6xl font-bold mb-6">Navigating Risk. Enabling Trust.</h1>
        <p className="text-xl text-slate-300 max-w-3xl mb-8">
          Executive advisory services helping organizations govern AI, strengthen resilience,
          manage technology risk, and navigate regulatory complexity.
        </p>
        <a className="bg-amber-600 px-6 py-3 rounded-lg" href="#contact">Book a Consultation</a>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-semibold mb-8">Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {["AI Risk & Governance","Technology Risk Management","Cyber Resilience",
          "Operational Resilience","Regulatory Compliance","Audit Transformation"].map(s=>(
            <div key={s} className="border border-slate-800 p-6 rounded-xl">
              <h3 className="font-semibold">{s}</h3>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-semibold mb-6">Schedule a Confidential Consultation</h2>
        <form className="grid gap-4">
          <input className="p-3 rounded bg-slate-900" placeholder="Name"/>
          <input className="p-3 rounded bg-slate-900" placeholder="Company"/>
          <input className="p-3 rounded bg-slate-900" placeholder="Work Email"/>
          <textarea className="p-3 rounded bg-slate-900" placeholder="Business Challenge"/>
          <button className="bg-amber-600 p-3 rounded">Request Consultation</button>
        </form>
      </section>
    </main>
  )
}
