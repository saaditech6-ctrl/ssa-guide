"use client"

type CsvRow = {
  parameter: string
  year2026: string
  year2027: string
  sourceUrl: string
}

export function DownloadCsvButton({
  rows,
  fileName,
}: {
  rows: CsvRow[]
  fileName: string
}) {
  function downloadCsv() {
    const escapeCsv = (value: string) => {
      const escaped = value.replace(/"/g, '""')
      return /[",\n]/.test(escaped) ? `"${escaped}"` : escaped
    }

    const csv = [
      ["Parameter", "2026", "2027", "Source"],
      ...rows.map((row) => [
        row.parameter,
        row.year2026,
        row.year2027,
        row.sourceUrl,
      ]),
    ]
      .map((row) => row.map(escapeCsv).join(","))
      .join("\n")

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement("a")
    anchor.href = url
    anchor.download = fileName
    document.body.appendChild(anchor)
    anchor.click()
    document.body.removeChild(anchor)
    URL.revokeObjectURL(url)
  }

  return (
    <button
      type="button"
      onClick={downloadCsv}
      className="inline-flex items-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
    >
      Download table as CSV
    </button>
  )
}
