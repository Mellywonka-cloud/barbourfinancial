import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { PrintButton } from "@/components/print-button"

export const metadata = {
  title: "Split Dollar Insurance Makes A Great Perk | Barbour Financial",
  description: "How split dollar life insurance can be used as an employee compensation strategy.",
}

export default function SplitDollarInsurancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-primary-dark">
      <div className="container px-6 py-12 max-w-3xl mx-auto">
        <Link
          href="/tax-shelter"
          className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Tax Shelter
        </Link>

        <article className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 space-y-6">
          <header className="space-y-2 border-b pb-4">
            <h1 className="text-3xl font-bold text-primary">Split Dollar Insurance Makes A Great Perk</h1>
            <p className="text-sm text-muted-foreground">Source: The Globe &amp; Mail &middot; February 15, 2003</p>
          </header>

          <div className="prose prose-lg max-w-none text-foreground space-y-4">
            <p>Employees aren&apos;t exactly entitled to claim a plethora of deductions. Never have been. Never will be. So why is it that employers insist on, and employees accept, straight salary as the only source of compensation? Salary is fully taxable, and not particularly creative.</p>

            <h3 className="text-xl font-bold text-primary">The Perk</h3>

            <p>A universal life (UL) policy has two essential components to it: the death benefit (or face amount) of the policy, and the investment component. A portion of each premium dollar that you pay on the policy covers the &quot;net cost of pure insurance&quot; to fund the death benefit, while the remainder goes into a growing pool of investments inside the policy (if you opt to invest in the policy, which can make sense since investment earnings grow tax sheltered inside the policy). Both the death benefit and the investment component of the policy are paid out tax-free at the time of the insured&apos;s death.</p>

            <p>The investment component of the policy can be accessed by the owner of the policy, perhaps to supplement retirement income from other sources. Amounts invested in the policy can be withdrawn on a taxable basis, or accessed in other tax-free ways.</p>

            <h3 className="text-xl font-bold text-primary">Have Employer Pay Your Share</h3>

            <p>Your employer would be responsible for paying that part of the premium that relates to the death benefit, while you would be responsible for the balance of the premium -- the portion that goes into the investment component of the policy. This arrangement can be a real perk, because you have the opportunity to take advantage of tax-sheltered investing inside a life insurance policy without having to pay for the actual cost of the insurance (your employer pays for that).</p>

            <p>Why not negotiate to have your employer pay your share of the premium in addition to his own? This will result in a taxable benefit to you, but it will still cost you less than paying for the premium yourself. Further, your employer should be able to deduct the cost of this employee benefit (although adding this benefit to your employment contract strengthens the argument that it&apos;s deductible to your employer). If you are a shareholder, the employee benefit may not be deductible.</p>

            <h3 className="text-xl font-bold text-primary">The Result</h3>

            <p>Consider the result. If you&apos;re a non-smoking male, age 45, your employer can purchase a UL policy with a $450,000 death benefit that will cost $10,000 in premiums annually if the intent is to build up as much as possible in the investment component of the policy. If your employer owns the death benefit, his premium will be $4,010 annually. The balance of $5,990 is your share, and goes into the investment component.</p>

            <p>If you were to retire at age 65, you&apos;d have $297,373 in the investment component of the policy available to you. By age 70, that amount is projected at $462,371. By age 80, the amount would be $1,032,595. These numbers, calculated by ManuLife, assume a 6% annual rate of return.</p>

            <p>Upon your death, your beneficiaries will receive, on a tax-free basis, any amount left in that investment component of the policy. As for your employer, he&apos;d receive the $450,000 death benefit tax-free, as a reimbursement of those costs he paid on the policy over the years.</p>
          </div>

          <div className="pt-4 border-t flex justify-end">
            <PrintButton />
          </div>
        </article>
      </div>
    </div>
  )
}
