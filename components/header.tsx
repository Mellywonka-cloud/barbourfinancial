"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center space-x-2">
          <div className="text-xl font-semibold text-primary md:text-2xl">Paul Barbour & Associates</div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/#services" className="text-sm font-medium transition-colors hover:text-accent">
            Services
          </Link>
          <Link href="/#about" className="text-sm font-medium transition-colors hover:text-accent">
            About
          </Link>
          <Link href="/#consultation" className="text-sm font-medium transition-colors hover:text-accent">
            Private Consultation
          </Link>
          <Link href="/#get-in-touch" className="text-sm font-medium transition-colors hover:text-accent">
            Contact
          </Link>
          <Button asChild size="sm" className="bg-accent hover:bg-accent/90">
            <a href="tel:9056393501">
              <Phone className="mr-2 h-4 w-4" />
              905-639-3501
            </a>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="border-t bg-background px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <Link href="/#services" className="text-sm font-medium" onClick={() => setIsMenuOpen(false)}>
              Services
            </Link>
            <Link href="/#about" className="text-sm font-medium" onClick={() => setIsMenuOpen(false)}>
              About
            </Link>
            <Link href="/#consultation" className="text-sm font-medium" onClick={() => setIsMenuOpen(false)}>
              Private Consultation
            </Link>
            <Link href="/#get-in-touch" className="text-sm font-medium" onClick={() => setIsMenuOpen(false)}>
              Contact
            </Link>
            <Button asChild size="sm" className="w-full bg-accent hover:bg-accent/90">
              <a href="tel:9056393501">
                <Phone className="mr-2 h-4 w-4" />
                Call 905-639-3501
              </a>
            </Button>
          </div>
        </nav>
      )}
    </header>
  )
}
