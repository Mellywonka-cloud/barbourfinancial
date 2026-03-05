import { BackToResourcesLink } from "@/components/back-to-resources-link"
import { PrintButton } from "@/components/print-button"

export default function GMWPPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-blue-800 print:bg-white print:min-h-0">
      <div className="container px-6 py-12 max-w-4xl mx-auto print:px-0 print:py-0">
        <BackToResourcesLink className="mb-8 print:hidden" />

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 space-y-6 print:shadow-none print:rounded-none print:p-0">
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Guaranteed Minimum Withdrawal Plan (GMWP)
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-lg leading-relaxed text-gray-700">
              The Guaranteed Minimum Withdrawal Plan (GMWP) is an innovative insurance solution that provides you with
              both growth potential and downside protection for your retirement income.
            </p>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Key Features</h2>
            <ul className="space-y-2 text-gray-700">
              <li>
                <strong>Income Guarantee:</strong> Receive guaranteed minimum withdrawal amounts regardless of market
                performance
              </li>
              <li>
                <strong>Growth Potential:</strong> Your investments can grow with market performance while maintaining
                downside protection
              </li>
              <li>
                <strong>Lifetime Income:</strong> Secure a steady income stream for life or a specified period
              </li>
              <li>
                <strong>Estate Protection:</strong> Preserve your legacy with minimum death benefit guarantees
              </li>
              <li>
                <strong>Flexibility:</strong> Choose from various investment options and withdrawal strategies
              </li>
            </ul>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4">How It Works</h2>
            <p className="text-gray-700 mb-8">
              A GMWP typically allows you to invest in segregated funds while guaranteeing a minimum percentage of your
              initial investment can be withdrawn annually. Even if market conditions cause your investment value to
              decline, your guaranteed withdrawal amount remains protected.
            </p>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4">GMWP Scenarios Illustrated</h2>
            <p className="text-gray-700 mb-6">
              The following graphs illustrate how the Guaranteed Minimum Withdrawal Plan works under different market conditions 
              and timing strategies:
            </p>

            <div className="space-y-8 my-8">
              {/* Graph 1: Take Money Later - Down Market */}
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="/images/gmwp-1.png" 
                  alt="GMWP Graph 1: Take Money Later in Down Market"
                  className="w-full"
                  loading="eager"
                />
                <div className="p-4 bg-gray-50">
                  <h4 className="font-semibold text-primary text-lg">1. Take Money Later: Down Market</h4>
                  <p className="text-gray-600 mt-1">
                    Even if the market declines, your guaranteed income base continues to grow, providing secure lifetime income.
                  </p>
                </div>
              </div>

              {/* Graph 2: Take Money Later - Up Market */}
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="/images/gmwp-2.png" 
                  alt="GMWP Graph 2: Take Money Later in Up Market"
                  className="w-full"
                  loading="eager"
                />
                <div className="p-4 bg-gray-50">
                  <h4 className="font-semibold text-primary text-lg">2. Take Money Later: Up Market</h4>
                  <p className="text-gray-600 mt-1">
                    In rising markets, your guaranteed income base locks in gains. Payments continue even if markets collapse later.
                  </p>
                </div>
              </div>

              {/* Graph 3: Take Money Now - Down Market */}
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="/images/gmwp-3.png" 
                  alt="GMWP Graph 3: Take Money Now in Down Market"
                  className="w-full"
                  loading="eager"
                />
                <div className="p-4 bg-gray-50">
                  <h4 className="font-semibold text-primary text-lg">3. Take Money Now: Down Market</h4>
                  <p className="text-gray-600 mt-1">
                    Start withdrawals immediately. Even if your account reaches zero, guaranteed payments continue for life.
                  </p>
                </div>
              </div>

              {/* Graph 4: Take Money Now - Up Market */}
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="/images/gmwp-4.png" 
                  alt="GMWP Graph 4: Take Money Now in Up Market"
                  className="w-full"
                  loading="eager"
                />
                <div className="p-4 bg-gray-50">
                  <h4 className="font-semibold text-primary text-lg">4. Take Money Now: Up Market</h4>
                  <p className="text-gray-600 mt-1">
                    In rising markets, your withdrawal amount can increase as your account grows. Payments continue even after a market collapse.
                  </p>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Who Should Consider a GMWP?</h2>
            <ul className="space-y-2 text-gray-700">
              <li>Individuals approaching retirement who want guaranteed income with growth potential</li>
              <li>Conservative investors seeking protection from market volatility</li>
              <li>Those looking to supplement pension or government benefits</li>
              <li>Anyone wanting to ensure they don't outlive their retirement savings</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Why Choose Paul Barbour & Associates?</h2>
            <p className="text-gray-700">
              With over 50 years of experience in financial services, Paul Barbour specializes in helping clients
              structure retirement income solutions that provide both security and growth. Our expertise includes:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>Comprehensive analysis of your retirement income needs</li>
              <li>Comparison of various GMWP products from leading carriers</li>
              <li>Integration with your overall retirement and estate planning strategy</li>
              <li>Ongoing support and portfolio review</li>
            </ul>

            <div className="bg-blue-50 border-l-4 border-accent p-6 mt-8">
              <h3 className="text-xl font-bold text-primary mb-3">Ready to Learn More?</h3>
              <p className="text-gray-700 mb-4">
                Contact us today to discuss how a Guaranteed Minimum Withdrawal Plan can provide you with retirement
                income certainty while maintaining growth potential.
              </p>
              <div className="space-y-2">
                <p className="text-gray-700">
                  <strong>Phone:</strong>{" "}
                  <a href="tel:905-639-3501" className="text-accent hover:underline">
                    905-639-3501
                  </a>
                </p>
                <p className="text-gray-700">
                  <strong>Email:</strong>{" "}
                  <a href="mailto:paul@barbourfinancial.com" className="text-accent hover:underline">
                    paul@barbourfinancial.com
                  </a>
                </p>
              </div>
            </div>

            <div className="pt-6 border-t flex justify-end print:hidden">
              <PrintButton />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
