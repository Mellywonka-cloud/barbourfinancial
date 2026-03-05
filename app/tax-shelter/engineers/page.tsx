"use client"

import Link from "next/link"
import { ArrowLeft, Printer } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ContactLink } from "@/components/contact-link"
import { BackToResourcesLink } from "@/components/back-to-resources-link"

export default function EngineersTaxShelterPage() {
  const rateData = [
    { age: 30, ccpeCost: 251, deathBenefit: 500000 },
    { age: 31, ccpeCost: 290, deathBenefit: 500000 },
    { age: 32, ccpeCost: 290, deathBenefit: 500000 },
    { age: 33, ccpeCost: 290, deathBenefit: 500000 },
    { age: 34, ccpeCost: 290, deathBenefit: 500000 },
    { age: 35, ccpeCost: 290, deathBenefit: 500000 },
    { age: 36, ccpeCost: 401, deathBenefit: 500000 },
    { age: 37, ccpeCost: 401, deathBenefit: 500000 },
    { age: 38, ccpeCost: 401, deathBenefit: 500000 },
    { age: 39, ccpeCost: 401, deathBenefit: 500000 },
    { age: 40, ccpeCost: 401, deathBenefit: 500000 },
    { age: 41, ccpeCost: 624, deathBenefit: 500000 },
    { age: 42, ccpeCost: 624, deathBenefit: 500000 },
    { age: 43, ccpeCost: 624, deathBenefit: 500000 },
    { age: 44, ccpeCost: 624, deathBenefit: 500000 },
    { age: 45, ccpeCost: 624, deathBenefit: 500000 },
    { age: 46, ccpeCost: 870, deathBenefit: 500000 },
    { age: 47, ccpeCost: 870, deathBenefit: 500000 },
    { age: 48, ccpeCost: 870, deathBenefit: 500000 },
    { age: 49, ccpeCost: 870, deathBenefit: 500000 },
    { age: 50, ccpeCost: 870, deathBenefit: 500000 },
    { age: 51, ccpeCost: 1596, deathBenefit: 500000 },
    { age: 52, ccpeCost: 1596, deathBenefit: 500000 },
    { age: 53, ccpeCost: 1596, deathBenefit: 500000 },
    { age: 54, ccpeCost: 1596, deathBenefit: 500000 },
    { age: 55, ccpeCost: 1596, deathBenefit: 500000 },
    { age: 56, ccpeCost: 2172, deathBenefit: 500000 },
    { age: 57, ccpeCost: 2172, deathBenefit: 500000 },
    { age: 58, ccpeCost: 2172, deathBenefit: 500000 },
    { age: 59, ccpeCost: 2172, deathBenefit: 500000 },
    { age: 60, ccpeCost: 2172, deathBenefit: 500000 },
    { age: 61, ccpeCost: 2903, deathBenefit: 500000 },
    { age: 62, ccpeCost: 2903, deathBenefit: 500000 },
    { age: 63, ccpeCost: 2903, deathBenefit: 500000 },
    { age: 64, ccpeCost: 2903, deathBenefit: 500000 },
    { age: 65, ccpeCost: 2903, deathBenefit: 500000 },
    { age: 66, ccpeCost: 4177, deathBenefit: 500000 },
    { age: 67, ccpeCost: 4177, deathBenefit: 500000 },
    { age: 68, ccpeCost: 4177, deathBenefit: 500000 },
    { age: 69, ccpeCost: 4177, deathBenefit: 500000 },
    { age: 70, ccpeCost: 4177, deathBenefit: 500000 },
    { age: 71, ccpeCost: 10264, deathBenefit: 500000 },
    { age: 72, ccpeCost: 10264, deathBenefit: 500000 },
    { age: 73, ccpeCost: 10264, deathBenefit: 500000 },
    { age: 74, ccpeCost: 10264, deathBenefit: 500000 },
    { age: 75, ccpeCost: 10264, deathBenefit: 500000 },
    { age: 76, ccpeCost: 25401, deathBenefit: 500000 },
    { age: 77, ccpeCost: 25401, deathBenefit: 500000 },
    { age: 78, ccpeCost: 25401, deathBenefit: 500000 },
    { age: 79, ccpeCost: 25401, deathBenefit: 500000 },
    { age: 80, ccpeCost: 25401, deathBenefit: 500000 },
    { age: 81, ccpeCost: 40176, deathBenefit: 500000 },
    { age: 82, ccpeCost: 40176, deathBenefit: 500000 },
    { age: 83, ccpeCost: 40176, deathBenefit: 500000 },
    { age: 84, ccpeCost: 40176, deathBenefit: 500000 },
    { age: 85, ccpeCost: 40176, deathBenefit: 500000 },
  ]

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
              Tax Sheltering with Universal Life for Engineers
            </h1>
            <p className="text-muted-foreground">
              Illustrated on $500,000 of insurance, male non-smoker
            </p>
          </div>

          {/* Rate Table - Now FIRST */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="border border-primary/50 px-4 py-3 text-center">Age</th>
                  <th className="border border-primary/50 px-4 py-3 text-center">CCPE $500,000 Coverage</th>
                  <th className="border border-primary/50 px-4 py-3 text-center">Death Benefit</th>
                </tr>
              </thead>
              <tbody>
                {rateData.map((row, index) => (
                  <tr key={row.age} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                    <td className="border border-border px-4 py-2 text-center font-medium">{row.age}</td>
                    <td className="border border-border px-4 py-2 text-center">
                      ${row.ccpeCost.toLocaleString()}
                    </td>
                    <td className="border border-border px-4 py-2 text-center">
                      ${row.deathBenefit.toLocaleString()}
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
