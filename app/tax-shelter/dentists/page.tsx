"use client"

import Link from "next/link"
import { ArrowLeft, Printer } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ContactLink } from "@/components/contact-link"
import { BackToResourcesLink } from "@/components/back-to-resources-link"

export default function DentistsTaxShelterPage() {
  const comparisonData = [
    { age: "under 25", rate1993: null, rate2010: 799, deathBenefit: 1000000 },
    { age: "25-29", rate1993: null, rate2010: 863, deathBenefit: 1000000 },
    { age: 30, rate1993: 911, rate2010: 879, deathBenefit: 1000000 },
    { age: 31, rate1993: 911, rate2010: 879, deathBenefit: 1000000 },
    { age: 32, rate1993: 911, rate2010: 879, deathBenefit: 1000000 },
    { age: 33, rate1993: 911, rate2010: 879, deathBenefit: 1000000 },
    { age: 34, rate1993: 911, rate2010: 879, deathBenefit: 1000000 },
    { age: 35, rate1993: 938, rate2010: 1075, deathBenefit: 1000000 },
    { age: 36, rate1993: 938, rate2010: 1075, deathBenefit: 1000000 },
    { age: 37, rate1993: 938, rate2010: 1075, deathBenefit: 1000000 },
    { age: 38, rate1993: 938, rate2010: 1075, deathBenefit: 1000000 },
    { age: 39, rate1993: 938, rate2010: 1075, deathBenefit: 1000000 },
    { age: 40, rate1993: 1497, rate2010: 1389, deathBenefit: 1000000 },
    { age: 41, rate1993: 1497, rate2010: 1389, deathBenefit: 1000000 },
    { age: 42, rate1993: 1497, rate2010: 1389, deathBenefit: 1000000 },
    { age: 43, rate1993: 1497, rate2010: 1389, deathBenefit: 1000000 },
    { age: 44, rate1993: 1497, rate2010: 1389, deathBenefit: 1000000 },
    { age: 45, rate1993: 2392, rate2010: 1981, deathBenefit: 1000000 },
    { age: 46, rate1993: 2392, rate2010: 1981, deathBenefit: 1000000 },
    { age: 47, rate1993: 2392, rate2010: 1981, deathBenefit: 1000000 },
    { age: 48, rate1993: 2392, rate2010: 1981, deathBenefit: 1000000 },
    { age: 49, rate1993: 2392, rate2010: 1981, deathBenefit: 1000000 },
    { age: 50, rate1993: 3516, rate2010: 2806, deathBenefit: 1000000 },
    { age: 51, rate1993: 3516, rate2010: 2806, deathBenefit: 1000000 },
    { age: 52, rate1993: 3516, rate2010: 2806, deathBenefit: 1000000 },
    { age: 53, rate1993: 3516, rate2010: 2806, deathBenefit: 1000000 },
    { age: 54, rate1993: 3516, rate2010: 2806, deathBenefit: 1000000 },
    { age: 55, rate1993: 4524, rate2010: 3925, deathBenefit: 1000000 },
    { age: 56, rate1993: 4524, rate2010: 3925, deathBenefit: 1000000 },
    { age: 57, rate1993: 4524, rate2010: 3925, deathBenefit: 1000000 },
    { age: 58, rate1993: 4524, rate2010: 3925, deathBenefit: 1000000 },
    { age: 59, rate1993: 4524, rate2010: 3925, deathBenefit: 1000000 },
    { age: 60, rate1993: 7962, rate2010: 6910, deathBenefit: 1000000 },
    { age: 61, rate1993: 7962, rate2010: 6910, deathBenefit: 1000000 },
    { age: 62, rate1993: 7962, rate2010: 6910, deathBenefit: 1000000 },
    { age: 63, rate1993: 7962, rate2010: 6910, deathBenefit: 1000000 },
    { age: 64, rate1993: 7962, rate2010: 6910, deathBenefit: 1000000 },
    { age: 65, rate1993: 7962, rate2010: 18006, deathBenefit: 1000000 },
    { age: 66, rate1993: 7962, rate2010: 18006, deathBenefit: 1000000 },
    { age: 67, rate1993: 7962, rate2010: 18006, deathBenefit: 1000000 },
    { age: 68, rate1993: 7962, rate2010: 18006, deathBenefit: 1000000 },
    { age: 69, rate1993: 7962, rate2010: 18006, deathBenefit: 1000000 },
    { age: 70, rate1993: 39810, rate2010: 42046, deathBenefit: 1000000 },
    { age: 71, rate1993: 39810, rate2010: 42046, deathBenefit: 1000000 },
    { age: 72, rate1993: 39810, rate2010: 42046, deathBenefit: 1000000 },
    { age: 73, rate1993: 39810, rate2010: 42046, deathBenefit: 1000000 },
    { age: 74, rate1993: 39810, rate2010: 42046, deathBenefit: 1000000 },
    { age: 75, rate1993: 79620, rate2010: 78483, deathBenefit: 1000000 },
    { age: 76, rate1993: 79620, rate2010: 78483, deathBenefit: 1000000 },
    { age: 77, rate1993: 79620, rate2010: 78483, deathBenefit: 1000000 },
    { age: 78, rate1993: 79620, rate2010: 78483, deathBenefit: 1000000 },
    { age: 79, rate1993: 79620, rate2010: 78483, deathBenefit: 1000000 },
    { age: 80, rate1993: 189240, rate2010: 150402, deathBenefit: 1000000 },
    { age: 81, rate1993: 189240, rate2010: 150402, deathBenefit: 1000000 },
    { age: 82, rate1993: 189240, rate2010: 150402, deathBenefit: 1000000 },
    { age: 83, rate1993: 189240, rate2010: 150402, deathBenefit: 1000000 },
    { age: 84, rate1993: 189240, rate2010: 150402, deathBenefit: 1000000 },
    { age: 85, rate1993: 189240, rate2010: 150402, deathBenefit: 1000000 },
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
              CDIP Life Plan Illustration
            </h1>
            <p className="text-muted-foreground">
              Illustrated on $1,000,000 of insurance, male non-smoker
            </p>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="border border-primary/50 px-4 py-3 text-center">Age</th>
                  <th className="border border-primary/50 px-4 py-3 text-center">1993 Dentists Rate</th>
                  <th className="border border-primary/50 px-4 py-3 text-center">2010 Dentists Rate</th>
                  <th className="border border-primary/50 px-4 py-3 text-center">Death Benefit</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                    <td className="border border-border px-4 py-2 text-center font-medium">{row.age}</td>
                    <td className="border border-border px-4 py-2 text-center">
                      {row.rate1993 ? `$${row.rate1993.toLocaleString()}` : "-"}
                    </td>
                    <td className="border border-border px-4 py-2 text-center">
                      ${row.rate2010.toLocaleString()}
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
