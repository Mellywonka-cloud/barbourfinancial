"use client"

import { useState } from "react"
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react"
import Link from "next/link"

export function NavigationMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isResourcesOpen, setIsResourcesOpen] = useState(false)

  const resourceLinks = [
    // Internal pages / forms first
    { href: "/medical-form", label: "Complete Medical Form" },
    { href: "/group-benefit-quote", label: "Group Benefit Quote Form" },
    { href: "/corporate-estate-bond", label: "Corporate Estate Bond" },
    { href: "/tax-shelter", label: "Tax Shelter in Universal Life" },
    { href: "/gmwp", label: "Guaranteed Minimum Withdrawal Plan" },
    // External links
    { href: "https://www.term4sale.com", label: "Shop Term Insurance", external: true },
    { href: "https://www.cannex.com", label: "Current Interest Rates", external: true },
    { href: "https://www.fundlibrary.com", label: "Track Your Funds", external: true },
    { href: "https://www.benecaid.com", label: "Benecaid", external: true },
    // Sales Disclosure last
    { href: "/sales-disclosure", label: "Sales Disclosure Form" },
  ]

  return (
    <div className="relative">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Desktop Dropdown */}
      <div className="hidden lg:block relative">
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center gap-2 px-4 py-2 hover:bg-secondary rounded-lg transition-colors text-sm font-medium"
        >
          Menu
          <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
        </button>

        {isDropdownOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => {
                setIsDropdownOpen(false)
                setIsResourcesOpen(false)
              }}
            />
            <div className="absolute left-0 top-full mt-2 w-56 bg-card border border-border rounded-lg shadow-lg overflow-visible z-20">
              <nav className="py-2">
                <Link
                  href="#home"
                  className="block px-4 py-2 hover:bg-secondary transition-colors text-sm"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="#services"
                  className="block px-4 py-2 hover:bg-secondary transition-colors text-sm"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Services
                </Link>
                <Link
                  href="#about"
                  className="block px-4 py-2 hover:bg-secondary transition-colors text-sm"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  About
                </Link>
                <Link
                  href="#consultation"
                  className="block px-4 py-2 hover:bg-secondary transition-colors text-sm"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Private Consultation
                </Link>
                <div
                  className="relative"
                  onMouseEnter={() => setIsResourcesOpen(true)}
                  onMouseLeave={() => setIsResourcesOpen(false)}
                >
                  <button
                    onClick={() => setIsResourcesOpen(!isResourcesOpen)}
                    className="w-full flex items-center justify-between px-4 py-2 hover:bg-secondary transition-colors text-sm text-left"
                  >
                    Resources & Forms
                    <ChevronRight className={`w-4 h-4 transition-transform ${isResourcesOpen ? "rotate-90" : ""}`} />
                  </button>

                  {isResourcesOpen && (
                    <div className="absolute left-full top-0 ml-1 w-72 bg-card border border-border rounded-lg shadow-xl overflow-hidden z-30">
                      <nav className="py-2 max-h-[500px] overflow-y-auto">
                        {resourceLinks.map((link, index) => (
                          <a
                            key={index}
                            href={link.href}
                            target={link.external ? "_blank" : undefined}
                            rel={link.external ? "noopener noreferrer" : undefined}
                            className="block px-4 py-2.5 hover:bg-secondary transition-colors text-sm border-b border-border last:border-0"
                            onClick={() => {
                              setIsDropdownOpen(false)
                              setIsResourcesOpen(false)
                            }}
                          >
                            {link.label}
                            {link.external && <span className="ml-1 text-xs text-muted-foreground">↗</span>}
                          </a>
                        ))}
                      </nav>
                    </div>
                  )}
                </div>
                <Link
                  href="#get-in-touch"
                  className="block px-4 py-2 hover:bg-secondary transition-colors text-sm"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Contact
                </Link>
              </nav>
            </div>
          </>
        )}
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <>
          <div className="fixed inset-0 bg-black/20 z-40 lg:hidden" onClick={() => setIsOpen(false)} />
          <div className="fixed top-16 left-0 right-0 bg-card border-b border-border shadow-lg z-50 lg:hidden max-h-[80vh] overflow-y-auto">
            <nav className="container px-6 py-4 space-y-2">
              <Link
                href="#home"
                className="block px-4 py-3 hover:bg-secondary rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                href="#services"
                className="block px-4 py-3 hover:bg-secondary rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
              <Link
                href="#about"
                className="block px-4 py-3 hover:bg-secondary rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link
                href="#consultation"
                className="block px-4 py-3 hover:bg-secondary rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Private Consultation
              </Link>
              <div className="border-t border-border pt-2 mt-2">
                <div className="px-4 py-3 font-medium">Resources & Forms</div>
                <div className="pl-4 space-y-1">
                  {resourceLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="block px-4 py-2 text-sm hover:bg-secondary rounded-lg transition-colors text-muted-foreground"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                      {link.external && <span className="ml-1 text-xs">↗</span>}
                    </a>
                  ))}
                </div>
              </div>
              <Link
                href="#get-in-touch"
                className="block px-4 py-3 hover:bg-secondary rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
            </nav>
          </div>
        </>
      )}
    </div>
  )
}
