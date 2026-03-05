"use client"

import type React from "react"
import Link from "next/link"
import { ArrowLeft, Printer } from "lucide-react"
import { BackToResourcesLink } from "@/components/back-to-resources-link"
import { ContactLink } from "@/components/contact-link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"

export default function MedicalFormPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData.entries())

    try {
      const response = await fetch("/api/submit-medical-form", {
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
            <div className="text-6xl">✓</div>
            <h1 className="text-4xl font-bold text-primary">Thank You!</h1>
            <p className="text-xl text-muted-foreground">
              Your medical form has been submitted successfully. Paul will review your information and contact you
              shortly.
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
    <div className="min-h-screen bg-gradient-to-b from-primary to-primary-dark">
      <div className="container px-6 py-12 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <BackToResourcesLink />
          <Link
            href="/medical-form/print"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-muted-foreground border border-border rounded hover:bg-secondary transition-colors print:hidden"
          >
            <Printer className="w-3 h-3" />
            Print
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-primary">Medical Questionnaire</h1>
            <p className="text-xl text-muted-foreground">Complete your insurance medical form</p>
            <p className="text-sm text-muted-foreground">Fields marked with * are required</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Section 1: Personal Information */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-primary border-b pb-2">Section 1: Personal Information</h2>

              <div className="grid md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <select id="title" name="title" className="w-full px-3 py-2 border border-input rounded-md">
                    <option value="">Select...</option>
                    <option value="Mr">Mr.</option>
                    <option value="Mrs">Mrs.</option>
                    <option value="Ms">Ms.</option>
                    <option value="Dr">Dr.</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input id="firstName" name="firstName" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="middleName">Middle Name</Label>
                  <Input id="middleName" name="middleName" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input id="lastName" name="lastName" required />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="sin">Social Insurance Number</Label>
                  <Input id="sin" name="sin" placeholder="XXX-XXX-XXX" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                  <Input id="dateOfBirth" name="dateOfBirth" type="date" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender *</Label>
                  <select id="gender" name="gender" required className="w-full px-3 py-2 border border-input rounded-md">
                    <option value="">Select...</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="birthCity">City of Birth</Label>
                  <Input id="birthCity" name="birthCity" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="birthCountry">Country of Birth</Label>
                  <Input id="birthCountry" name="birthCountry" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="residenceAddress">Residence Address *</Label>
                <Input id="residenceAddress" name="residenceAddress" required />
              </div>

              <div className="grid md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <Input id="city" name="city" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="province">Province *</Label>
                  <Input id="province" name="province" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="postalCode">Postal Code *</Label>
                  <Input id="postalCode" name="postalCode" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="yearsAtAddress">Years at Address</Label>
                  <Input id="yearsAtAddress" name="yearsAtAddress" type="number" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="previousAddress">Previous Address (if less than 2 years at current)</Label>
                <Input id="previousAddress" name="previousAddress" />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="homePhone">Home Phone</Label>
                  <Input id="homePhone" name="homePhone" type="tel" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessPhone">Business Phone</Label>
                  <Input id="businessPhone" name="businessPhone" type="tel" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input id="email" name="email" type="email" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maritalStatus">Marital Status</Label>
                  <select id="maritalStatus" name="maritalStatus" className="w-full px-3 py-2 border border-input rounded-md">
                    <option value="">Select...</option>
                    <option value="single">Single</option>
                    <option value="married">Married</option>
                    <option value="commonlaw">Common Law</option>
                    <option value="divorced">Divorced</option>
                    <option value="widowed">Widowed</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Canadian Citizen?</Label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2">
                      <input type="radio" name="canadianCitizen" value="yes" /> Yes
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="canadianCitizen" value="no" /> No
                    </label>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="citizenship">If not Canadian, citizenship:</Label>
                  <Input id="citizenship" name="citizenship" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Language Preference</Label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2">
                      <input type="radio" name="language" value="english" defaultChecked /> English
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="language" value="french" /> French
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Owner/Beneficiary Information */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-primary border-b pb-2">Section 2: Owner/Beneficiary Information</h2>

              <div className="space-y-2">
                <Label htmlFor="policyOwner">Policy Owner (if different from insured)</Label>
                <Input id="policyOwner" name="policyOwner" />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ownerRelationship">Relationship to Insured</Label>
                  <Input id="ownerRelationship" name="ownerRelationship" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ownerDOB">Owner Date of Birth</Label>
                  <Input id="ownerDOB" name="ownerDOB" type="date" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="primaryBeneficiary">Primary Beneficiary *</Label>
                <Input id="primaryBeneficiary" name="primaryBeneficiary" required />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="beneficiaryRelationship">Relationship to Insured *</Label>
                  <Input id="beneficiaryRelationship" name="beneficiaryRelationship" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="beneficiaryDOB">Beneficiary Date of Birth</Label>
                  <Input id="beneficiaryDOB" name="beneficiaryDOB" type="date" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contingentBeneficiary">Contingent Beneficiary</Label>
                <Input id="contingentBeneficiary" name="contingentBeneficiary" />
              </div>
            </div>

            {/* Section 3: Employer/Business Information */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-primary border-b pb-2">Section 3: Employment Information</h2>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="employerName">Employer Name</Label>
                  <Input id="employerName" name="employerName" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="yearsEmployed">Years with Employer</Label>
                  <Input id="yearsEmployed" name="yearsEmployed" type="number" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="employerAddress">Employer Address</Label>
                <Input id="employerAddress" name="employerAddress" />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="occupation">Occupation/Job Title *</Label>
                  <Input id="occupation" name="occupation" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duties">Specific Duties</Label>
                  <Input id="duties" name="duties" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Self-Employed?</Label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="selfEmployed" value="yes" /> Yes
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="selfEmployed" value="no" /> No
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessDetails">If self-employed, describe your business:</Label>
                <Textarea id="businessDetails" name="businessDetails" rows={2} />
              </div>
            </div>

            {/* Section 4: Financial Information */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-primary border-b pb-2">Section 4: Financial Information</h2>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="annualIncome">Annual Earned Income *</Label>
                  <Input id="annualIncome" name="annualIncome" placeholder="$" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unearnedIncome">Annual Unearned Income (investments, etc.)</Label>
                  <Input id="unearnedIncome" name="unearnedIncome" placeholder="$" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="netWorth">Approximate Net Worth</Label>
                  <Input id="netWorth" name="netWorth" placeholder="$" />
                </div>
                <div className="space-y-2">
                  <Label>Have you ever declared bankruptcy?</Label>
                  <div className="flex gap-4 pt-2">
                    <label className="flex items-center gap-2">
                      <input type="radio" name="bankruptcy" value="yes" /> Yes
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="bankruptcy" value="no" /> No
                    </label>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bankruptcyDetails">If yes, provide details:</Label>
                <Textarea id="bankruptcyDetails" name="bankruptcyDetails" rows={2} />
              </div>
            </div>

            {/* Section 5: Existing Insurance & Lifestyle */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-primary border-b pb-2">Section 5: Existing Insurance & Lifestyle</h2>

              <div className="space-y-2">
                <Label htmlFor="existingInsurance">Existing Life Insurance (Company, Face Amount, Year Issued)</Label>
                <Textarea id="existingInsurance" name="existingInsurance" rows={3} placeholder="List all existing policies" />
              </div>

              <div className="space-y-2">
                <Label>Will any existing insurance be replaced?</Label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="replacingInsurance" value="yes" /> Yes
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="replacingInsurance" value="no" /> No
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Have you ever been declined, postponed, or rated for life or health insurance?</Label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="insuranceDeclined" value="yes" /> Yes
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="insuranceDeclined" value="no" /> No
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="declinedDetails">If yes, provide details:</Label>
                <Textarea id="declinedDetails" name="declinedDetails" rows={2} />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Do you participate in hazardous sports or activities? (skydiving, scuba diving, racing, etc.)</Label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2">
                      <input type="radio" name="hazardousSports" value="yes" /> Yes
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="hazardousSports" value="no" /> No
                    </label>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sportsDetails">If yes, describe:</Label>
                  <Input id="sportsDetails" name="sportsDetails" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Do you have a valid driver's license?</Label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2">
                      <input type="radio" name="driversLicense" value="yes" /> Yes
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="driversLicense" value="no" /> No
                    </label>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="drivingViolations">Any driving violations in last 5 years?</Label>
                  <Input id="drivingViolations" name="drivingViolations" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Do you use tobacco or nicotine products?</Label>
                <div className="flex flex-wrap gap-4">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="tobacco" value="never" /> Never
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="tobacco" value="current" /> Currently use
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="tobacco" value="quit12" /> Quit within 12 months
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="tobacco" value="quitOver12" /> Quit over 12 months ago
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tobaccoDetails">If current or former user, type and frequency:</Label>
                <Input id="tobaccoDetails" name="tobaccoDetails" />
              </div>

              <div className="space-y-2">
                <Label>Do you have existing disability income insurance?</Label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="disabilityInsurance" value="yes" /> Yes
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="disabilityInsurance" value="no" /> No
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="disabilityDetails">If yes, monthly benefit amount:</Label>
                <Input id="disabilityDetails" name="disabilityDetails" placeholder="$" />
              </div>
            </div>

            {/* Section 6: Health Information */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-primary border-b pb-2">Section 6: Health Information</h2>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="height">Height *</Label>
                  <div className="flex gap-2">
                    <Input id="heightFeet" name="heightFeet" placeholder="Feet" type="number" className="w-20" />
                    <Input id="heightInches" name="heightInches" placeholder="Inches" type="number" className="w-20" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (lbs) *</Label>
                  <Input id="weight" name="weight" type="number" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="physician">Name of Personal Physician</Label>
                <Input id="physician" name="physician" />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="physicianAddress">Physician Address</Label>
                  <Input id="physicianAddress" name="physicianAddress" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="physicianPhone">Physician Phone</Label>
                  <Input id="physicianPhone" name="physicianPhone" type="tel" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastExam">Date of Last Medical Exam</Label>
                <Input id="lastExam" name="lastExam" type="date" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="medicalConditions">Current or past medical conditions, surgeries, or hospitalizations:</Label>
                <Textarea id="medicalConditions" name="medicalConditions" rows={4} placeholder="Please list any medical conditions, surgeries, hospitalizations, or ongoing treatments" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="medications">Current medications:</Label>
                <Textarea id="medications" name="medications" rows={3} placeholder="List all current medications, dosage, and reason for taking" />
              </div>

              <div className="space-y-4">
                <Label className="font-semibold">Family History (parents and siblings):</Label>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fatherHealth">Father's Health / Age at Death & Cause</Label>
                    <Input id="fatherHealth" name="fatherHealth" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="motherHealth">Mother's Health / Age at Death & Cause</Label>
                    <Input id="motherHealth" name="motherHealth" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="siblingsHealth">Siblings' Health History</Label>
                  <Textarea id="siblingsHealth" name="siblingsHealth" rows={2} />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Family history of heart disease, cancer, diabetes, or other hereditary conditions?</Label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="familyHistory" value="yes" /> Yes
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="familyHistory" value="no" /> No
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="familyHistoryDetails">If yes, provide details:</Label>
                <Textarea id="familyHistoryDetails" name="familyHistoryDetails" rows={2} />
              </div>
            </div>

            {/* Section 7: Coverage Requested */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-primary border-b pb-2">Section 7: Coverage Requested</h2>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="coverageAmount">Face Amount Requested *</Label>
                  <Input id="coverageAmount" name="coverageAmount" placeholder="$" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="coverageType">Type of Coverage</Label>
                  <select id="coverageType" name="coverageType" className="w-full px-3 py-2 border border-input rounded-md">
                    <option value="">Select...</option>
                    <option value="term10">Term 10</option>
                    <option value="term20">Term 20</option>
                    <option value="term30">Term 30</option>
                    <option value="termToAge65">Term to Age 65</option>
                    <option value="wholeLife">Whole Life</option>
                    <option value="universalLife">Universal Life</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="additionalInfo">Additional Information or Special Requests</Label>
                <Textarea id="additionalInfo" name="additionalInfo" rows={3} placeholder="Any other information you'd like to share" />
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
              <p className="text-sm text-blue-800">
                <strong>Privacy Notice:</strong> Your information will be sent securely to Paul Barbour and will be kept
                confidential. It will only be used for the purpose of processing your insurance application.
                For more details, please see our full Privacy Policy, linked on the homepage.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button type="submit" disabled={isSubmitting} className="px-8 py-6 text-lg bg-accent hover:bg-accent/90">
                {isSubmitting ? "Submitting..." : "Submit Medical Form"}
              </Button>
              <Link
                href="/#resources"
                className="inline-flex items-center px-6 py-3 border-2 border-border rounded-lg hover:bg-secondary transition-colors"
              >
                Cancel
              </Link>
              <ContactLink className="inline-flex items-center px-6 py-3 border-2 border-border rounded-lg hover:bg-secondary transition-colors">
                Contact Us
              </ContactLink>
              <Link
                href="/medical-form/print"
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
