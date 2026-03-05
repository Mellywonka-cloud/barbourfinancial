"use client"

import Link from "next/link"
import { ArrowLeft, Printer } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ContactLink } from "@/components/contact-link"
import { BackToResourcesLink } from "@/components/back-to-resources-link"

export default function CPAsTaxShelterPage() {
  const comparisonData = [
    { age: 30, newPlan: 222, oldPlan: 349, coverage: 500000, linked: true },
    { age: 31, newPlan: 222, oldPlan: 349, coverage: 500000 },
    { age: 32, newPlan: 222, oldPlan: 349, coverage: 500000 },
    { age: 33, newPlan: 222, oldPlan: 349, coverage: 500000 },
    { age: 34, newPlan: 222, oldPlan: 349, coverage: 500000 },
    { age: 35, newPlan: 264, oldPlan: 414, coverage: 500000, linked: true },
    { age: 36, newPlan: 264, oldPlan: 414, coverage: 500000 },
    { age: 37, newPlan: 264, oldPlan: 414, coverage: 500000 },
    { age: 38, newPlan: 264, oldPlan: 414, coverage: 500000 },
    { age: 39, newPlan: 264, oldPlan: 414, coverage: 500000 },
    { age: 40, newPlan: 396, oldPlan: 622, coverage: 500000, linked: true },
    { age: 41, newPlan: 396, oldPlan: 622, coverage: 500000 },
    { age: 42, newPlan: 396, oldPlan: 622, coverage: 500000 },
    { age: 43, newPlan: 396, oldPlan: 622, coverage: 500000 },
    { age: 44, newPlan: 396, oldPlan: 622, coverage: 500000 },
    { age: 45, newPlan: 660, oldPlan: 1036, coverage: 500000, linked: true },
    { age: 46, newPlan: 660, oldPlan: 1036, coverage: 500000 },
    { age: 47, newPlan: 660, oldPlan: 1036, coverage: 500000 },
    { age: 48, newPlan: 660, oldPlan: 1036, coverage: 500000 },
    { age: 49, newPlan: 660, oldPlan: 1036, coverage: 500000 },
    { age: 50, newPlan: 1089, oldPlan: 1684, coverage: 500000, linked: true },
    { age: 51, newPlan: 1089, oldPlan: 1684, coverage: 500000 },
    { age: 52, newPlan: 1089, oldPlan: 1684, coverage: 500000 },
    { age: 53, newPlan: 1089, oldPlan: 1684, coverage: 500000 },
    { age: 54, newPlan: 1089, oldPlan: 1684, coverage: 500000 },
    { age: 55, newPlan: 1364, oldPlan: 2721, coverage: 500000, linked: true },
    { age: 56, newPlan: 1364, oldPlan: 2721, coverage: 500000 },
    { age: 57, newPlan: 1364, oldPlan: 2721, coverage: 500000 },
    { age: 58, newPlan: 1364, oldPlan: 2721, coverage: 500000 },
    { age: 59, newPlan: 1364, oldPlan: 2721, coverage: 500000 },
    { age: 60, newPlan: 2436, oldPlan: 3888, coverage: 500000, linked: true },
    { age: 61, newPlan: 2436, oldPlan: 3888, coverage: 500000 },
    { age: 62, newPlan: 2436, oldPlan: 3888, coverage: 500000 },
    { age: 63, newPlan: 2436, oldPlan: 3888, coverage: 500000 },
    { age: 64, newPlan: 2436, oldPlan: 3888, coverage: 500000 },
    { age: 65, newPlan: 3097, oldPlan: 3888, coverage: 500000, oldCoverage: 450000 },
    { age: 66, newPlan: 3097, oldPlan: 3888, coverage: 500000, oldCoverage: 400000 },
    { age: 67, newPlan: 3097, oldPlan: 3888, coverage: 500000, oldCoverage: 350000 },
    { age: 68, newPlan: 3097, oldPlan: 3888, coverage: 500000, oldCoverage: 300000 },
    { age: 69, newPlan: 3097, oldPlan: 3888, coverage: 500000, oldCoverage: 250000 },
    { age: 70, newPlan: 6197, oldPlan: 3888, coverage: 500000, oldCoverage: 200000 },
    { age: 71, newPlan: 6197, oldPlan: 3888, coverage: 500000, oldCoverage: 150000 },
    { age: 72, newPlan: 6197, oldPlan: 3888, coverage: 500000, oldCoverage: 100000 },
    { age: 73, newPlan: 6197, oldPlan: 0, coverage: 500000, oldCoverage: 50000 },
    { age: 74, newPlan: 6197, oldPlan: 0, coverage: 500000, oldCoverage: 0 },
    { age: 75, newPlan: 15243, coverage: 500000 },
    { age: 76, newPlan: 15243, coverage: 500000 },
    { age: 77, newPlan: 15243, coverage: 500000 },
    { age: 78, newPlan: 15243, coverage: 500000 },
    { age: 79, newPlan: 15243, coverage: 500000 },
    { age: 80, newPlan: 26191, coverage: 500000 },
    { age: 81, newPlan: 26191, coverage: 500000 },
    { age: 82, newPlan: 26191, coverage: 500000 },
    { age: 83, newPlan: 26191, coverage: 500000 },
    { age: 84, newPlan: 26191, coverage: 500000 },
    { age: 85, newPlan: 0, coverage: 0, note: "cancels" },
  ]

  const ageLinks: Record<number, string> = {
    30: "/tax-shelter/cpas/illustrations/30",
    35: "/tax-shelter/cpas/illustrations/35",
    40: "/tax-shelter/cpas/illustrations/40",
    45: "/tax-shelter/cpas/illustrations/45",
    50: "/tax-shelter/cpas/illustrations/50",
    55: "/tax-shelter/cpas/illustrations/55",
    60: "/tax-shelter/cpas/illustrations/60",
  }

  function handlePrint() {
    window.print()
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-primary-dark">
      <div className="container px-6 py-12 max-w-5xl mx-auto">
        <div className="flex flex-wrap items-center gap-4 mb-8 print:hidden">
          <Link
            href="/tax-shelter"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Tax Shelter
          </Link>
          <span className="text-white/50">|</span>
          <BackToResourcesLink />
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 space-y-8">
          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold text-primary">
              CPA Life Insurance Comparison
            </h1>
            <p className="text-muted-foreground">
              Illustrated on $500,000 of insurance, male non-smoker
            </p>
          </div>

          {/* Quick Age Links */}
          <div className="bg-secondary/50 p-4 rounded-lg print:hidden">
            <p className="text-sm font-medium text-primary mb-3">View detailed illustrations by age:</p>
            <div className="flex flex-wrap gap-2">
              {Object.entries(ageLinks).map(([age, url]) => (
                <Link
                  key={age}
                  href={url}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary text-white rounded text-sm font-medium hover:bg-accent transition-colors"
                >
                  Age {age}
                </Link>
              ))}
            </div>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  <th colSpan={2} className="bg-green-600 text-white px-3 py-2 text-center border border-green-700">
                    New Plan
                  </th>
                  <th rowSpan={2} className="bg-primary text-white px-3 py-2 text-center border border-primary/70">
                    Age
                  </th>
                  <th colSpan={2} className="bg-gray-600 text-white px-3 py-2 text-center border border-gray-700">
                    Old Plan
                  </th>
                </tr>
                <tr>
                  <th className="bg-green-500 text-white px-3 py-2 text-center border border-green-600 text-xs">
                    Cost/year + 8% PST
                  </th>
                  <th className="bg-green-500 text-white px-3 py-2 text-center border border-green-600 text-xs">
                    Coverage
                  </th>
                  <th className="bg-gray-500 text-white px-3 py-2 text-center border border-gray-600 text-xs">
                    Premium
                  </th>
                  <th className="bg-gray-500 text-white px-3 py-2 text-center border border-gray-600 text-xs">
                    Coverage
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row) => (
                  <tr key={row.age} className={row.linked ? "bg-blue-50" : ""}>
                    <td className="border border-border px-3 py-1.5 text-center">
                      {row.newPlan > 0 ? `$${row.newPlan.toLocaleString()}` : "-"}
                    </td>
                    <td className="border border-border px-3 py-1.5 text-center">
                      {row.coverage > 0 ? `$${row.coverage.toLocaleString()}` : row.note || "-"}
                    </td>
                    <td className="border border-border px-3 py-1.5 text-center font-medium bg-secondary/30">
                      {row.linked && ageLinks[row.age] ? (
                        <Link
                          href={ageLinks[row.age]}
                          className="text-accent hover:underline font-bold"
                        >
                          [{row.age}]
                        </Link>
                      ) : (
                        row.age
                      )}
                    </td>
                    <td className="border border-border px-3 py-1.5 text-center">
                      {row.oldPlan !== undefined ? (row.oldPlan > 0 ? `$${row.oldPlan.toLocaleString()}` : "-") : ""}
                    </td>
                    <td className="border border-border px-3 py-1.5 text-center">
                      {row.oldCoverage !== undefined
                        ? row.oldCoverage > 0
                          ? `$${row.oldCoverage.toLocaleString()}`
                          : "-"
                        : row.oldPlan !== undefined
                          ? `$${row.coverage.toLocaleString()}`
                          : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-6 border-t print:hidden">
            <ContactLink className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-semibold">
              Contact Us to Discuss Your Options
            </ContactLink>
            
            <button
              onClick={handlePrint}
              className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-muted-foreground border border-border rounded hover:bg-secondary transition-colors"
            >
              <Printer className="w-3 h-3" />
              Print
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
