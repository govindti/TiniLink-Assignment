"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Trash2, BarChart2, Copy, ExternalLink, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"

interface LinkData {
  shortCode: string
  originalUrl: string
  totalClicks: number
  lastClicked?: string
  createdAt: string
}

export function LinkList() {
  const [links, setLinks] = useState<LinkData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [copied, setCopied] = useState<string | null>(null)
  const router = useRouter()

  const fetchLinks = async () => {
    try {
      const res = await fetch("/api/links")
      if (res.ok) {
        const data = await res.json()
        setLinks(data)
      }
    } catch (error) {
      console.error("Failed to fetch links:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchLinks()
  }, [])

  // Listen for refresh events from the form
  useEffect(() => {
  
    const interval = setInterval(fetchLinks, 2000)
    return () => clearInterval(interval)
  }, [])

  const handleDelete = async (code: string) => {
    if (!confirm("Are you sure you want to delete this link?")) return

    setDeleting(code)
    try {
      const res = await fetch(`/api/links/${code}`, { method: "DELETE" })
      if (res.ok) {
        setLinks(links.filter((l) => l.shortCode !== code))
      }
    } catch (error) {
      console.error("Failed to delete link:", error)
    } finally {
      setDeleting(null)
    }
  }

  const copyToClipboard = (code: string) => {
    const url = `${window.location.origin}/${code}`
    navigator.clipboard.writeText(url)
    setCopied(code)
    setTimeout(() => setCopied(null), 2000)
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
      </div>
    )
  }

  if (links.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
        <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
          <LinkIcon className="h-6 w-6 text-blue-500" />
        </div>
        <h3 className="text-lg font-medium text-gray-900">No links yet</h3>
        <p className="text-gray-500 mt-1">Create your first short link above!</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 font-medium text-gray-700">Short Link</th>
              <th className="px-6 py-4 font-medium text-gray-700">Original URL</th>
              <th className="px-6 py-4 font-medium text-gray-700">Clicks</th>
              <th className="px-6 py-4 font-medium text-gray-700">Last Clicked</th>
              <th className="px-6 py-4 font-medium text-gray-700 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {links.map((link) => (
              <tr key={link.shortCode} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">/{link.shortCode}</span>
                    <button
                      onClick={() => copyToClipboard(link.shortCode)}
                      className="text-gray-400 hover:text-blue-600 transition-colors"
                      title="Copy full URL"
                    >
                      {copied === link.shortCode ? (
                        <span className="text-xs text-green-600 font-medium">Copied!</span>
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="max-w-[300px] truncate text-gray-600" title={link.originalUrl}>
                    {link.originalUrl}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {link.totalClicks}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-500">
                  {link.lastClicked
                    ? new Date(link.lastClicked).toLocaleDateString() +
                      " " +
                      new Date(link.lastClicked).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                    : "Never"}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <a
                      href={`/${link.shortCode}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Test Redirect"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <Link
                      href={`/code/${link.shortCode}`}
                      className="p-2 text-blue-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="View Stats"
                    >
                      <BarChart2 className="h-4 w-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(link.shortCode)}
                      disabled={deleting === link.shortCode}
                      className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                      title="Delete"
                    >
                      {deleting === link.shortCode ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function LinkIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      height="24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  )
}
