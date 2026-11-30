import SectionTitle from "./SectionTitle";
import { HISTORY } from "@/lib/media";

export default function History() {
  return (
    <section id="history" className="bg-zinc-50 py-32 md:py-48">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-4">
            <SectionTitle eyebrow="History" title="Our Story." />
          </div>

          <div className="lg:col-span-8 lg:pt-4">
            <p className="text-base md:text-lg text-zinc-600 leading-relaxed max-w-2xl mb-16">
              {HISTORY.intro}
            </p>

            <ol className="border-t border-zinc-200">
              {HISTORY.milestones.map((milestone) => (
                <li
                  key={milestone.title}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 border-b border-zinc-200 py-8"
                >
                  <span className="md:col-span-3 text-xs font-mono text-zinc-500 md:pt-1">
                    {milestone.date}
                  </span>
                  <div className="md:col-span-9">
                    <h3 className="text-lg md:text-xl font-bold tracking-tight text-zinc-900 mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-sm md:text-base text-zinc-500 leading-relaxed">
                      {milestone.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
