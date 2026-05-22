export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20 flex flex-col gap-20">

      {/* Hero */}
      <section className="flex flex-col gap-6 text-center">
        <div className="inline-block mx-auto px-3 py-1 rounded-full border border-[#58a6ff33] bg-[#58a6ff11] text-[#58a6ff] text-xs font-mono tracking-widest uppercase">
          AI-Powered Hardware Design
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-[#e6edf3]">
          Generate Custom{" "}
          <span className="text-[#58a6ff]">Retro Game Console</span>{" "}
          Designs
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto">
          Input your console specs — CPU, RAM, ports — and instantly get production-ready
          Gerber files and 3D-printable STL case designs. Built for indie devs and hardware hobbyists.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Start Designing — $29/mo
          </a>
          <a
            href="#faq"
            className="px-8 py-3 rounded-lg border border-[#30363d] text-[#c9d1d9] font-medium text-base hover:border-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="flex justify-center gap-8 text-sm text-[#8b949e] pt-2">
          <span>✦ PCB Layout Generation</span>
          <span>✦ Gerber Export</span>
          <span>✦ STL Case Files</span>
        </div>
      </section>

      {/* Pricing */}
      <section className="flex flex-col gap-6 items-center">
        <h2 className="text-2xl font-bold text-[#e6edf3]">Simple Pricing</h2>
        <div className="w-full max-w-sm border border-[#58a6ff55] rounded-2xl bg-[#161b22] p-8 flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-[#e6edf3]">Pro Designer</span>
            <span className="px-2 py-0.5 rounded-full bg-[#58a6ff22] text-[#58a6ff] text-xs font-mono">POPULAR</span>
          </div>
          <div className="flex items-end gap-1">
            <span className="text-5xl font-extrabold text-[#58a6ff]">$29</span>
            <span className="text-[#8b949e] mb-2">/month</span>
          </div>
          <ul className="flex flex-col gap-2 text-sm text-[#c9d1d9]">
            {[
              "Unlimited PCB layout generations",
              "Gerber file downloads",
              "3D-printable STL case exports",
              "Parametric design editor",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="mt-2 w-full text-center px-6 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
          <p className="text-xs text-[#8b949e] text-center">Cancel anytime. No hidden fees.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-[#e6edf3] text-center">FAQ</h2>
        <div className="flex flex-col gap-4">
          {[
            {
              q: "What file formats are exported?",
              a: "You get industry-standard Gerber files (RS-274X) for PCB fabrication and STL files for 3D printing your console case."
            },
            {
              q: "Do I need hardware design experience?",
              a: "No. Our AI handles the technical layout. You just specify your components — CPU, RAM, ports — and the tool generates a valid, manufacturable design."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes. Cancel with one click from your account dashboard. You keep access until the end of your billing period."
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#21262d] rounded-xl bg-[#161b22] p-5 flex flex-col gap-2">
              <p className="font-semibold text-[#e6edf3]">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pt-4 border-t border-[#21262d]">
        © {new Date().getFullYear()} Retro Console Design Generator. All rights reserved.
      </footer>
    </main>
  );
}
