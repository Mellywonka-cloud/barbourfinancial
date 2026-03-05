"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, Printer } from "lucide-react"
import { illustrations } from "../data"
import { BackToResourcesLink } from "@/components/back-to-resources-link"
import { PrintButton } from "@/components/print-button"

const fmt = (n: number) => n > 0 ? `$${n.toLocaleString()}` : "-"

const validAges = [30, 35, 40, 45, 50, 55, 60]

export default function IllustrationPage() {
  const params = useParams()
  const age = Number(params.age)

  if (!validAges.includes(age)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-muted-foreground">Invalid age. Please select from: {validAges.join(", ")}</p>
      </div>
    )
  }

  const data = illustrations[age]

  function handlePrint() {
    window.print()
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-primary-dark print:bg-white print:min-h-0">
      <div className="container px-6 py-12 max-w-5xl mx-auto print:px-0 print:py-0">
        <div className="flex flex-wrap items-center gap-4 mb-8 print:hidden">
          <Link
            href="/tax-shelter/cpas"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to CPA Comparison
          </Link>
          <span className="text-white/50">|</span>
          <BackToResourcesLink />
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-10 space-y-6 print:shadow-none print:rounded-none print:p-0 print:space-y-2">
          {/* Header */}
          <div className="text-center border-b pb-4 print:pb-2">
            <h1 className="text-2xl md:text-3xl font-bold text-primary print:text-base">
              Pension Maximizer - Universal Life Insurance Plan
            </h1>
            <p className="text-sm text-muted-foreground mt-1 print:text-[9px] print:mt-0">
              Starting Age: {age} | Annual Deposit: {fmt(data.annualDeposit)} | GIC Rate: {data.gicRate}% | Bank Loan Rate: {data.bankLoanRate}%
            </p>
            <p className="text-xs text-muted-foreground mt-1 print:text-[8px] print:mt-0">
              Paul Barbour &amp; Associates - Health and Wealth Management
            </p>
          </div>

          {/* Age Navigation */}
          <div className="flex flex-wrap gap-2 justify-center print:hidden">
            {validAges.map((a) => (
              <Link
                key={a}
                href={`/tax-shelter/cpas/illustrations/${a}`}
                className={`px-3 py-1.5 text-sm rounded font-medium transition-colors ${
                  a === age
                    ? "bg-primary text-white"
                    : "bg-secondary text-primary hover:bg-accent hover:text-white"
                }`}
              >
                Age {a}
              </Link>
            ))}
          </div>

          {/* Phase 1: Accumulation */}
          <div className="print:break-after-page">
            <h2 className="text-lg font-bold text-primary mb-3 print:text-sm print:mb-1">Phase 1: Accumulation</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs print:text-[8px]">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="px-2 py-2 print:px-1 print:py-0.5 text-center border border-primary/70">Year</th>
                    <th className="px-2 py-2 print:px-1 print:py-0.5 text-center border border-primary/70">Age</th>
                    <th className="px-2 py-2 print:px-1 print:py-0.5 text-center border border-primary/70">Annual Deposit</th>
                    <th className="px-2 py-2 print:px-1 print:py-0.5 text-center border border-primary/70">After-Tax Estate Value</th>
                    <th className="px-2 py-2 print:px-1 print:py-0.5 text-center border border-primary/70">Account Value</th>
                    <th className="px-2 py-2 print:px-1 print:py-0.5 text-center border border-primary/70">Cancellation Value</th>
                    <th className="px-2 py-2 print:px-1 print:py-0.5 text-center border border-primary/70">After-Tax Account Estate Value</th>
                  </tr>
                </thead>
                <tbody>
                  {data.accumulation.map((row) => (
                    <tr key={row.year} className="even:bg-secondary/30">
                      <td className="px-2 py-1 print:px-1 print:py-0 text-center border border-border">{row.year}</td>
                      <td className="px-2 py-1 print:px-1 print:py-0 text-center border border-border font-medium">{row.age}</td>
                      <td className="px-2 py-1 print:px-1 print:py-0 text-right border border-border">{fmt(row.deposit)}</td>
                      <td className="px-2 py-1 print:px-1 print:py-0 text-right border border-border">{fmt(row.estateValue)}</td>
                      <td className="px-2 py-1 print:px-1 print:py-0 text-right border border-border">{fmt(row.accountValue)}</td>
                      <td className="px-2 py-1 print:px-1 print:py-0 text-right border border-border">{fmt(row.cancellationValue)}</td>
                      <td className="px-2 py-1 print:px-1 print:py-0 text-right border border-border">{fmt(row.afterTaxEstateValue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Phase 2: Retirement Income */}
          <div className="print:break-before-page">
            <h2 className="text-lg font-bold text-primary mb-3 print:text-sm print:mb-1">Phase 2: Retirement Income</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs print:text-[8px]">
                <thead>
                  <tr className="bg-accent text-white">
                    <th className="px-2 py-2 print:px-1 print:py-0.5 text-center border border-accent/70">Year</th>
                    <th className="px-2 py-2 print:px-1 print:py-0.5 text-center border border-accent/70">Age</th>
                    <th className="px-2 py-2 print:px-1 print:py-0.5 text-center border border-accent/70">Retirement Income After-Tax</th>
                    <th className="px-2 py-2 print:px-1 print:py-0.5 text-center border border-accent/70">After-Tax Estate Value</th>
                    <th className="px-2 py-2 print:px-1 print:py-0.5 text-center border border-accent/70">Accum. Bank Loan</th>
                    <th className="px-2 py-2 print:px-1 print:py-0.5 text-center border border-accent/70">Cancellation Account</th>
                    <th className="px-2 py-2 print:px-1 print:py-0.5 text-center border border-accent/70">Retirement Income (Alt)</th>
                    <th className="px-2 py-2 print:px-1 print:py-0.5 text-center border border-accent/70">After-Tax Estate (Alt)</th>
                  </tr>
                </thead>
                <tbody>
                  {data.retirement.map((row) => (
                    <tr key={row.year} className="even:bg-secondary/30">
                      <td className="px-2 py-1 print:px-1 print:py-0 text-center border border-border">{row.year}</td>
                      <td className="px-2 py-1 print:px-1 print:py-0 text-center border border-border font-medium">{row.age}</td>
                      <td className="px-2 py-1 print:px-1 print:py-0 text-right border border-border">{fmt(row.retirementIncome)}</td>
                      <td className="px-2 py-1 print:px-1 print:py-0 text-right border border-border">{fmt(row.afterTaxEstateValue)}</td>
                      <td className="px-2 py-1 print:px-1 print:py-0 text-right border border-border">{fmt(row.bankLoan)}</td>
                      <td className="px-2 py-1 print:px-1 print:py-0 text-right border border-border">{fmt(row.cancellationAccount)}</td>
                      <td className="px-2 py-1 print:px-1 print:py-0 text-right border border-border">{fmt(row.retirementIncomeAlt)}</td>
                      <td className="px-2 py-1 print:px-1 print:py-0 text-right border border-border">{fmt(row.afterTaxEstateValueAlt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end pt-4 border-t print:hidden">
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
