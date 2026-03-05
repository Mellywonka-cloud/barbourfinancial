import { NextRequest, NextResponse } from "next/server"

const VALID_AGES = ["30", "35", "40", "45", "50", "55", "60"]

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ age: string }> }
) {
  const { age } = await params

  if (!VALID_AGES.includes(age)) {
    return NextResponse.json({ error: "Invalid age" }, { status: 400 })
  }

  try {
    const response = await fetch(`https://barbourfinancial.com/docs/age${age}.pdf`)

    if (!response.ok) {
      return NextResponse.json(
        { error: "PDF not found" },
        { status: response.status }
      )
    }

    const pdfBuffer = await response.arrayBuffer()

    return new NextResponse(pdfBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="age${age}-comparison.pdf"`,
        "Cache-Control": "public, max-age=86400, s-maxage=86400",
      },
    })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch PDF" },
      { status: 500 }
    )
  }
}
