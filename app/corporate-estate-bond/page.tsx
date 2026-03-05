import Link from "next/link"
import { BackToResourcesLink } from "@/components/back-to-resources-link"
import { ContactLink } from "@/components/contact-link"
import { PrintButton } from "@/components/print-button"

export const metadata = {
  title: "Corporate Estate Bond | Barbour Financial",
  description:
    "Learn how the Corporate Estate Bond works to increase funds available to your heirs and reduce corporate tax exposure.",
}

export default function CorporateEstateBondPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-primary-dark print:bg-white print:min-h-0">
      <div className="container px-6 py-12 max-w-4xl mx-auto print:px-0 print:py-0">
        <BackToResourcesLink className="mb-8 print:hidden" />

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 space-y-8 print:shadow-none print:rounded-none print:p-0">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-primary">Corporate Estate Bond</h1>
            <p className="text-xl text-muted-foreground">How the Corporate Estate Bond Works</p>
          </div>

          <div className="space-y-6 text-foreground">
            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Your Situation</h2>
              <p className="leading-relaxed">
                Your company is an operating company or an investment holding company. It has retained profits or
                surplus cash that is not paid to you, since you do not need the income. Your corporation invests the
                cash in GIC's or other taxable investments, which you earmark for your heirs or favourite charity. You
                want a financial planning strategy that will increase the funds available when you die.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">
                An Option to Consider - The Corporate Estate Bond
              </h2>
              <p className="leading-relaxed">
                This financial planning strategy requires your corporation to use its surplus cash to purchase a life
                insurance policy. By replacing the taxable investments with a life insurance policy, you will increase
                the funds available to your heirs when you die, reduce the amount of current and future tax your
                corporation pays, and create a mechanism to move funds out of your corporation tax-free when you die.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">How Does the Corporate Estate Bond Work?</h2>
              <div className="space-y-4">
                <p className="leading-relaxed">
                  Your corporation purchases a life insurance policy on your life and is the beneficiary of the policy.
                  The corporation deposits funds into the policy in excess of what is needed to pay the policy charges,
                  creating cash value. This cash value accumulates on a tax-deferred basis, increasing the death benefit
                  payable under the policy.
                </p>
                <p className="leading-relaxed">
                  When you die, your corporation receives the proceeds of the policy, tax-free. The corporation receives
                  a credit to its capital dividend account for the amount of the life insurance proceeds, less the
                  insurance policy's adjusted cost basis. Dividends can then be paid - tax-free - to your estate out of
                  the capital dividend account.
                </p>
                <p className="leading-relaxed">
                  By taking advantage of the Corporate Estate Bond, you have moved corporate investment dollars from a
                  tax-exposed environment to a tax-sheltered environment, increasing the amount you give to your heirs
                  or favourite charity when you die.
                </p>
              </div>
            </section>

            <section className="bg-secondary/50 p-6 rounded-lg">
              <h2 className="text-2xl font-bold text-primary mb-4">Policy Value Projection Example</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Male age 50, Non-smoker, $1,000,000 Face Amount, Transamerica AEGON different interest options Universal Life Policy
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-primary text-white">
                    <tr>
                      <th className="px-2 py-2 text-left">Year</th>
                      <th className="px-2 py-2 text-left">Age</th>
                      <th className="px-2 py-2 text-right">Premium</th>
                      <th className="px-2 py-2 text-right">Assumed Rate of Return</th>
                      <th className="px-2 py-2 text-right">Total Rate of Return</th>
                      <th className="px-2 py-2 text-right">Fund Value</th>
                      <th className="px-2 py-2 text-right">Annual Charges</th>
                      <th className="px-2 py-2 text-right">Side Account Balance</th>
                      <th className="px-2 py-2 text-right">Cash Value</th>
                      <th className="px-2 py-2 text-right">Death Benefit</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="px-2 py-1">1</td>
                      <td className="px-2 py-1">51</td>
                      <td className="px-2 py-1 text-right">$68,764</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$67,892</td>
                      <td className="px-2 py-1 text-right">$4,149</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">$34,892</td>
                      <td className="px-2 py-1 text-right">$1,067,892</td>
                    </tr>
                    <tr className="border-b">
                      <td className="px-2 py-1">2</td>
                      <td className="px-2 py-1">52</td>
                      <td className="px-2 py-1 text-right">$68,764</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$139,434</td>
                      <td className="px-2 py-1 text-right">$4,525</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">$89,434</td>
                      <td className="px-2 py-1 text-right">$1,139,434</td>
                    </tr>
                    <tr className="border-b">
                      <td className="px-2 py-1">3</td>
                      <td className="px-2 py-1">53</td>
                      <td className="px-2 py-1 text-right">$68,764</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$214,884</td>
                      <td className="px-2 py-1 text-right">$4,939</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">$139,884</td>
                      <td className="px-2 py-1 text-right">$1,214,884</td>
                    </tr>
                    <tr className="border-b">
                      <td className="px-2 py-1">4</td>
                      <td className="px-2 py-1">54</td>
                      <td className="px-2 py-1 text-right">$29,661</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$252,061</td>
                      <td className="px-2 py-1 text-right">$5,388</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">$177,061</td>
                      <td className="px-2 py-1 text-right">$1,252,061</td>
                    </tr>
                    <tr className="border-b">
                      <td className="px-2 py-1">5</td>
                      <td className="px-2 py-1">55</td>
                      <td className="px-2 py-1 text-right">$29,661</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$290,575</td>
                      <td className="px-2 py-1 text-right">$5,884</td>
                      <td className="px-2 py-1 text-right">$57,848</td>
                      <td className="px-2 py-1 text-right">$232,727</td>
                      <td className="px-2 py-1 text-right">$1,305,693</td>
                    </tr>
                    <tr className="border-b">
                      <td className="px-2 py-1">6</td>
                      <td className="px-2 py-1">56</td>
                      <td className="px-2 py-1 text-right">$29,661</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$330,515</td>
                      <td className="px-2 py-1 text-right">$6,436</td>
                      <td className="px-2 py-1 text-right">$61,966</td>
                      <td className="px-2 py-1 text-right">$268,549</td>
                      <td className="px-2 py-1 text-right">$1,362,133</td>
                    </tr>
                    <tr className="border-b">
                      <td className="px-2 py-1">7</td>
                      <td className="px-2 py-1">57</td>
                      <td className="px-2 py-1 text-right">$29,661</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$371,993</td>
                      <td className="px-2 py-1 text-right">$7,044</td>
                      <td className="px-2 py-1 text-right">$66,337</td>
                      <td className="px-2 py-1 text-right">$305,656</td>
                      <td className="px-2 py-1 text-right">$1,420,310</td>
                    </tr>
                    <tr className="border-b">
                      <td className="px-2 py-1">8</td>
                      <td className="px-2 py-1">58</td>
                      <td className="px-2 py-1 text-right">$56,414</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$440,984</td>
                      <td className="px-2 py-1 text-right">$7,708</td>
                      <td className="px-2 py-1 text-right">$70,974</td>
                      <td className="px-2 py-1 text-right">$370,010</td>
                      <td className="px-2 py-1 text-right">$1,505,982</td>
                    </tr>
                    <tr className="border-b">
                      <td className="px-2 py-1">9</td>
                      <td className="px-2 py-1">59</td>
                      <td className="px-2 py-1 text-right">$56,414</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$511,534</td>
                      <td className="px-2 py-1 text-right">$8,457</td>
                      <td className="px-2 py-1 text-right">$75,893</td>
                      <td className="px-2 py-1 text-right">$435,641</td>
                      <td className="px-2 py-1 text-right">$1,594,196</td>
                    </tr>
                    <tr className="border-b bg-secondary/50">
                      <td className="px-2 py-1 font-semibold">10</td>
                      <td className="px-2 py-1">60</td>
                      <td className="px-2 py-1 text-right">$56,414</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$584,543</td>
                      <td className="px-2 py-1 text-right">$9,297</td>
                      <td className="px-2 py-1 text-right">$55,175</td>
                      <td className="px-2 py-1 text-right">$529,368</td>
                      <td className="px-2 py-1 text-right">$1,639,718</td>
                    </tr>
                    <tr className="border-b bg-secondary/50">
                      <td className="px-2 py-1 font-semibold">15</td>
                      <td className="px-2 py-1">65</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$751,437</td>
                      <td className="px-2 py-1 text-right">$14,453</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">$751,437</td>
                      <td className="px-2 py-1 text-right">$1,470,867</td>
                    </tr>
                    <tr className="border-b bg-secondary/50">
                      <td className="px-2 py-1 font-semibold">20</td>
                      <td className="px-2 py-1">70</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$969,766</td>
                      <td className="px-2 py-1 text-right">$21,133</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">$969,766</td>
                      <td className="px-2 py-1 text-right">$1,360,159</td>
                    </tr>
                    <tr className="border-b bg-secondary/50">
                      <td className="px-2 py-1 font-semibold">25</td>
                      <td className="px-2 py-1">75</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$1,253,067</td>
                      <td className="px-2 py-1 text-right">$29,638</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">$1,253,067</td>
                      <td className="px-2 py-1 text-right">$1,507,118</td>
                    </tr>
                    <tr className="border-b bg-secondary/50">
                      <td className="px-2 py-1 font-semibold">30</td>
                      <td className="px-2 py-1">80</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$1,619,631</td>
                      <td className="px-2 py-1 text-right">$39,849</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">$1,619,631</td>
                      <td className="px-2 py-1 text-right">$1,867,957</td>
                    </tr>
                    <tr className="border-b bg-secondary/50">
                      <td className="px-2 py-1 font-semibold">35</td>
                      <td className="px-2 py-1">85</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$2,093,251</td>
                      <td className="px-2 py-1 text-right">$51,588</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">$2,093,251</td>
                      <td className="px-2 py-1 text-right">$2,523,496</td>
                    </tr>
                    <tr className="border-b bg-secondary/50">
                      <td className="px-2 py-1 font-semibold">40</td>
                      <td className="px-2 py-1">90</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$2,705,379</td>
                      <td className="px-2 py-1 text-right">$64,610</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">$2,705,379</td>
                      <td className="px-2 py-1 text-right">$3,260,952</td>
                    </tr>
                    <tr className="border-b bg-secondary/50">
                      <td className="px-2 py-1 font-semibold">45</td>
                      <td className="px-2 py-1">95</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$3,496,189</td>
                      <td className="px-2 py-1 text-right">$78,503</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">$3,496,189</td>
                      <td className="px-2 py-1 text-right">$4,213,749</td>
                    </tr>
                    <tr className="bg-secondary/50">
                      <td className="px-2 py-1 font-semibold">50</td>
                      <td className="px-2 py-1">100</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">5.00%</td>
                      <td className="px-2 py-1 text-right">6.25%</td>
                      <td className="px-2 py-1 text-right">$4,518,358</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">$0</td>
                      <td className="px-2 py-1 text-right">$4,518,358</td>
                      <td className="px-2 py-1 text-right">$4,518,358</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-4 text-xs text-muted-foreground border-t pt-6">
              <h3 className="text-sm font-semibold text-primary">Important Disclaimers</h3>
              <p>
                This projection is based on Transamerica Life Canada's current interest rates, insurance charges, and 
                premium tax rates. Premium taxes may vary depending on the province where the policyowner resides. 
                Interest rates, insurance charges, and premium tax rates are subject to change by Transamerica Life Canada.
              </p>
              <p>
                The Index Interest Option is only available in Year 5 and later and only when it is declared by 
                Transamerica Life Canada. The 5.0% Assumed Rate of Return is a weighted average of the Primary and 
                Index Interest Options, where 75% of the funds are in the Primary Interest Option and 25% of the funds 
                are in the Index Interest Option. The 6.25% Total Rate of Return is based on adding a 1.25% Bonus 
                (25% of 5%) to the Assumed Rate of Return. Bonus interest is only credited in Year 11 and later when 
                premiums have been paid in full as scheduled.
              </p>
              <p>
                The cash values and death benefits shown are not guaranteed and will vary based on the actual interest 
                rates credited, the insurance charges deducted, and the premium tax rates charged. Actual results may 
                be more or less favourable than those shown.
              </p>
              <p>
                This material is for information purposes only and should not be construed as providing legal or tax advice. 
                Prospective investors should consult their own professional advisors as to the legal, tax, financial 
                and any other considerations relevant to them in connection with this investment.
              </p>
            </section>

            <div className="pt-6 border-t flex items-center justify-between print:hidden">
              <ContactLink className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-semibold">
                Contact Us to Learn More
              </ContactLink>
              <PrintButton />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
