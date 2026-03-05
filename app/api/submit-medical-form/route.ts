import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const data = await request.json()

    // Format the email content
    const emailContent = `
New Medical Form Submission

PERSONAL INFORMATION:
Name: ${data.firstName} ${data.lastName}
Date of Birth: ${data.dateOfBirth}
Gender: ${data.gender}

CONTACT INFORMATION:
Address: ${data.address}
City: ${data.city}
Province: ${data.province}
Postal Code: ${data.postalCode}
Phone: ${data.phone}
Email: ${data.email}

HEALTH INFORMATION:
Height: ${data.height} cm
Weight: ${data.weight} kg
Smoker: ${data.smoker}

Medical Conditions:
${data.medicalConditions || "None specified"}

Family History:
${data.familyHistory || "None specified"}

INSURANCE INFORMATION:
Desired Coverage: ${data.coverageAmount}

Existing Coverage:
${data.existingCoverage || "None specified"}

Additional Information:
${data.additionalInfo || "None specified"}

Submitted: ${new Date().toLocaleString()}
    `

    // Log the submission (in production, this would send an actual email)
    console.log("[v0] Medical Form Submission:", emailContent)
    console.log("[v0] Would send email to: paul@barbourfinancial.com")

    // In a production environment, you would integrate with an email service like Resend, SendGrid, etc.
    // For now, we're simulating success

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error processing medical form:", error)
    return NextResponse.json({ success: false, error: "Failed to process form" }, { status: 500 })
  }
}
