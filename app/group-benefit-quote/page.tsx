"use client"

import type React from "react"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Printer } from "lucide-react"
import { BackToResourcesLink } from "@/components/back-to-resources-link"
import { ContactLink } from "@/components/contact-link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"

export default function GroupBenefitQuotePage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [employeeCount, setEmployeeCount] = useState(5)

  function addMoreEmployees() {
    setEmployeeCount((prev) => prev + 5)
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData.entries())

    try {
      const response = await fetch("/api/submit-benefit-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setSubmitted(true)
      } else {
        alert("There was an error submitting the form. Please try again or contact us directly.")
      }
    } catch (error) {
      alert("There was an error submitting the form. Please try again or contact us directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-primary to-primary-dark">
        <div className="container px-6 py-12 max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center space-y-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <span className="text-green-600 text-3xl font-bold">✓</span>
            </div>
            <h1 className="text-4xl font-bold text-primary">Thank You!</h1>
            <p className="text-xl text-muted-foreground">
              Your group benefit quote request has been submitted. Paul will review your information and contact you
              with a customized quote shortly.
            </p>
            <Link
              href="/#resources"
              className="inline-block px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-semibold"
            >
              Return to Resources
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-primary-dark print:bg-white">
      <div className="container px-6 py-12 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8 print:hidden">
          <BackToResourcesLink />
          <Link
            href="/group-benefit-quote/print"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-muted-foreground border border-border rounded hover:bg-secondary transition-colors print:hidden"
          >
            <Printer className="w-3 h-3" />
            Print
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 space-y-8 print:shadow-none print:p-0">
          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold text-primary">Group Benefit Quote Form</h1>
            <p className="text-muted-foreground">
              Please complete the information below for each employee to receive a customized group benefit quote.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Company Information */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-primary border-b pb-2">Company Information</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name *</Label>
                  <Input id="companyName" name="companyName" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contactName">Contact Name *</Label>
                  <Input id="contactName" name="contactName" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="companyAddress">Company Address</Label>
                <Input id="companyAddress" name="companyAddress" placeholder="Street address, city, postal code" />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone *</Label>
                  <Input id="phone" name="phone" type="tel" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" name="email" type="email" />
                </div>
              </div>
            </div>

            {/* Employee Information Table */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-primary border-b pb-2">Employee Information</h2>
              <p className="text-sm text-muted-foreground">
                Enter information for each employee. Click "Add More Employees" if you need additional rows.
              </p>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-primary text-white">
                      <th className="border border-primary/50 px-3 py-2 text-left text-sm font-semibold">#</th>
                      <th className="border border-primary/50 px-3 py-2 text-left text-sm font-semibold">Name</th>
                      <th className="border border-primary/50 px-3 py-2 text-left text-sm font-semibold">Date of Birth</th>
                      <th className="border border-primary/50 px-3 py-2 text-left text-sm font-semibold">Gender</th>
                      <th className="border border-primary/50 px-3 py-2 text-left text-sm font-semibold">Income/yr.</th>
                      <th className="border border-primary/50 px-3 py-2 text-left text-sm font-semibold">Job Duty</th>
                      <th className="border border-primary/50 px-3 py-2 text-left text-sm font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: employeeCount }, (_, i) => i + 1).map((num) => (
                      <tr key={num} className="border-b">
                        <td className="border border-border px-3 py-2 text-center font-medium bg-secondary/30">{num}</td>
                        <td className="border border-border px-1 py-1">
                          <Input 
                            name={`employee${num}Name`} 
                            className="border-0 h-9 text-sm"
                            placeholder="Full name"
                          />
                        </td>
                        <td className="border border-border px-1 py-1">
                          <Input 
                            name={`employee${num}DOB`} 
                            type="date"
                            className="border-0 h-9 text-sm"
                          />
                        </td>
                        <td className="border border-border px-1 py-1">
                          <select 
                            name={`employee${num}Gender`}
                            className="w-full h-9 px-2 text-sm border-0 bg-transparent"
                          >
                            <option value="">Select</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                          </select>
                        </td>
                        <td className="border border-border px-1 py-1">
                          <Input 
                            name={`employee${num}Income`}
                            className="border-0 h-9 text-sm"
                            placeholder="$"
                          />
                        </td>
                        <td className="border border-border px-1 py-1">
                          <Input 
                            name={`employee${num}JobDuty`}
                            className="border-0 h-9 text-sm"
                            placeholder="Job title/duties"
                          />
                        </td>
                        <td className="border border-border px-1 py-1">
                          <select 
                            name={`employee${num}Status`}
                            className="w-full h-9 px-2 text-sm border-0 bg-transparent"
                          >
                            <option value="">Select</option>
                            <option value="single">Single</option>
                            <option value="family">Family</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={addMoreEmployees}
                className="mt-4 bg-transparent"
              >
                + Add 5 More Employees
              </Button>
            </div>

            {/* Coverage Requirements */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-primary border-b pb-2">Coverage Requirements</h2>

              <div className="space-y-2">
                <Label>Coverage Types Interested In</Label>
                <div className="grid md:grid-cols-2 gap-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" name="coverageExtendedHealth" value="yes" className="w-4 h-4" />
                    <span className="text-sm">Extended Health Care</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" name="coverageDental" value="yes" className="w-4 h-4" />
                    <span className="text-sm">Dental Care</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" name="coverageLife" value="yes" className="w-4 h-4" />
                    <span className="text-sm">Life Insurance & AD&D</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" name="coverageDisability" value="yes" className="w-4 h-4" />
                    <span className="text-sm">Short & Long Term Disability</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" name="coverageCriticalIllness" value="yes" className="w-4 h-4" />
                    <span className="text-sm">Critical Illness</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" name="coverageEAP" value="yes" className="w-4 h-4" />
                    <span className="text-sm">Employee Assistance Program</span>
                  </label>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="currentProvider">Current Benefits Provider (if any)</Label>
                  <Input id="currentProvider" name="currentProvider" placeholder="Name of current provider" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="renewalDate">Current Plan Renewal Date</Label>
                  <Input id="renewalDate" name="renewalDate" type="date" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="additionalNotes">Additional Notes or Requirements</Label>
                <Textarea
                  id="additionalNotes"
                  name="additionalNotes"
                  placeholder="Any specific coverage requirements, budget considerations, or questions"
                  rows={4}
                />
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 print:hidden">
              <p className="text-sm text-blue-800">
                <strong>What Happens Next:</strong> Paul will review your information and prepare a customized group
                benefit quote. You can expect to hear back within 1-2 business days to discuss your options.
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
              <p className="text-sm text-blue-800">
                <strong>Privacy Notice:</strong> Your information will be sent securely to Paul Barbour and will be kept
                confidential. It will only be used for the purpose of processing your group benefit quote.
                For more details, please see our full Privacy Policy, linked on the homepage.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 print:hidden">
              <Button type="submit" disabled={isSubmitting} className="px-8 py-6 text-lg bg-accent hover:bg-accent/90">
                {isSubmitting ? "Submitting..." : "Request Quote"}
              </Button>
              <ContactLink className="inline-flex items-center px-6 py-3 border-2 border-border rounded-lg hover:bg-secondary transition-colors">
                Contact Us
              </ContactLink>
              <Link
                href="/group-benefit-quote/print"
                target="_blank"
                className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-muted-foreground border border-border rounded hover:bg-secondary transition-colors"
              >
                <Printer className="w-3 h-3" />
                Print
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
