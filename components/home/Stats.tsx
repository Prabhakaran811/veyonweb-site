import { stats } from "@/data/stats";

export default function Stats() {
  if (!stats.length) return null;

  return (
    <section className="bg-primary text-white" aria-labelledby="company-statistics">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_2fr] lg:items-center lg:px-8 lg:py-16">
        <div>
          <h2 id="company-statistics" className="text-3xl font-semibold tracking-tight sm:text-4xl">VEYON in numbers</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/80">Experience across industrial engineering and software solutions.</p>
        </div>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15 sm:grid-cols-3">
          {stats.map(({ value, suffix, label }) => (
            <div key={label} className="flex flex-col-reverse gap-2 bg-primary px-5 py-6 sm:p-7">
              <dt className="text-sm font-medium text-white/80">{label}</dt>
              <dd className="text-4xl font-semibold tracking-tight text-accent sm:text-5xl">{value}{suffix}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
