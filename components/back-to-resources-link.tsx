import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export function BackToResourcesLink({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/#resources"
      className={`inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors ${className}`}
    >
      <ArrowLeft className="w-4 h-4" />
      Back to Resources
    </Link>
  )
}
