import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const data = await request.json()

    // Format the email content
    const emailContent = `
New Group Benefit Quote Request

COMPANY INFORMATION:
Company Name: ${data.companyName}
Industry: ${data.industry}
Number of Employees: ${data.numEmployees}
Year Established: ${data.yearEstablished || "Not specified"}

CONTACT PERSON:
Name: ${data.contactFirstName} ${data.contactLastName}
Title: ${data.contactTitle}
Phone: ${data.contactPhone}
Email: ${data.contactEmail}

COMPANY ADDRESS:
${data.companyAddress}
${data.companyCity}, ${data.companyProvince} ${data.companyPostalCode}

COVERAGE REQUIREMENTS:
Extended Health Care: ${data.coverageExtendedHealth || "No"}
Dental Care: ${data.coverageDental || "No"}
Life Insurance & AD&D: ${data.coverageLife || "No"}
Disability: ${data.coverageDisability || "No"}
Critical Illness: ${data.coverageCriticalIllness || "No"}
Employee Assistance Program: ${data.coverageEAP || "No"}

Current Provider: ${data.currentProvider || "None"}
Renewal Date: ${data.renewalDate || "Not specified"}

Employee Demographics:
${data.employeeDemographics || "Not specified"}

Additional Notes:
${data.additionalNotes || "None"}

Submitted: ${new Date().toLocaleString()}
    `

    // Log the submission (in production, this would send an actual email)
    console.log("[v0] Benefit Quote Request:", emailContent)
    console.log("[v0] Would send email to: paul@barbourfinancial.com")

    // In a production environment, you would integrate with an email service

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error processing benefit quote:", error)
    return NextResponse.json({ success: false, error: "Failed to process form" }, { status: 500 })
  }
}
