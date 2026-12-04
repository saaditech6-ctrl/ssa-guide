import Link from "next/link"

type RelatedTool = {
  href: string
  label: string
  description: string
}

type RelatedGuide = {
  href: string
  label: string
}

export function RelatedTools({
  tools,
  currentPath,
}: {
  tools: RelatedTool[]
  currentPath: string
}) {
  const visibleTools = tools
    .filter((tool) => tool.href !== currentPath)
    .slice(0, 3)

  if (visibleTools.length === 0) return null

  return (
    <section aria-labelledby="related-tools-heading">
      <h2
        id="related-tools-heading"
        className="mb-4 font-playfair text-2xl font-bold text-[#071530]"
      >
        Related tools
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visibleTools.map((tool) => (
          <li key={tool.href}>
            <Link
              href={tool.href}
              className="block h-full rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#0b7357] hover:shadow-sm"
            >
              <span className="font-semibold text-[#071530]">{tool.label}</span>
              <span className="mt-1 block text-sm leading-6 text-slate-600">
                {tool.description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function RelatedGuides({
  guides,
}: {
  guides: RelatedGuide[]
}) {
  const visibleGuides = guides.slice(0, 3)

  if (visibleGuides.length === 0) return null

  return (
    <section aria-labelledby="related-guides-heading" className="mt-10">
      <h2
        id="related-guides-heading"
        className="mb-3 font-playfair text-xl font-bold text-[#071530]"
      >
        Related guides
      </h2>
      <ul className="space-y-2 text-sm">
        {visibleGuides.map((guide) => (
          <li key={guide.href}>
            <Link
              href={guide.href}
              className="font-semibold text-[#0b7357] underline decoration-slate-300 underline-offset-2 hover:text-[#071530]"
            >
              {guide.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
