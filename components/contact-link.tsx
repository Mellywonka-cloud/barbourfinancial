import React from "react"
import Link from "next/link"

interface ContactLinkProps {
  className?: string
  children?: React.ReactNode
}

export function ContactLink({ className = "", children = "Contact Us" }: ContactLinkProps) {
  return (
    <Link
      href="/#get-in-touch"
      className={className}
    >
      {children}
    </Link>
  )
}
