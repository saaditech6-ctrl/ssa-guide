import { ArrowUpRight } from "lucide-react"

const GUIDE_URL = "https://aminergy.gumroad.com/l/pnudlz"

export function PlanningGuideCta() {
  return (
    <aside className="my-6 rounded-2xl bg-[#071530] p-5 text-white shadow-md sm:p-6">
      <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-400">
            Retirement planning resource
          </p>
          <h2 className="text-lg font-bold sm:text-xl">
            Take the next step in your retirement planning
          </h2>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-300">
            Explore this guide for more support with Social Security and retirement decisions.
          </p>
        </div>
        <a
          href={GUIDE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-[#071530] shadow-sm transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
        >
          Explore the guide
          <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </div>
    </aside>
  )
}
