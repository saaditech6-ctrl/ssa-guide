import { PlanningGuideCta } from "@/components/PlanningGuideCta"

export default function CalculatorsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {children}
      <div className="container-site mx-auto max-w-6xl px-4 pb-4">
        <PlanningGuideCta />
      </div>
    </>
  )
}
