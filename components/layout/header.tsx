import Link from "next/link"
import { Link2 } from "lucide-react"

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-5xl">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-xl text-blue-600 hover:text-blue-700 transition-colors"
        >
          <Link2 className="h-6 w-6" />
          <span>TinyLink</span>
        </Link>
        <nav className="flex gap-4">
          {/* <Link href="/" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            Dashboard
          </Link> */}
          <Link
            href="/healthz"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            target="_blank"
          >
            System Status
          </Link>
        </nav>
      </div>
    </header>
  )
}
