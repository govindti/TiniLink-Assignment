"use client"

import type React from "react"

import { useState } from "react"
import { Loader2, LinkIcon, ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"

export function CreateLinkForm() {
  const [url, setUrl] = useState("")
  const [shortCode, setShortCode] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const res = await fetch("/api/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, shortCode: shortCode || undefined }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong")
      }

      setSuccess(true)
      setUrl("")
      setShortCode("")
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create link")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-7 space-y-2">
            <label htmlFor="url" className="text-sm font-medium text-gray-700">
              Destination URL
            </label>
            <div className="relative">
              <LinkIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                id="url"
                type="url"
                placeholder="https://example.com/my-long-url"
                required
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="md:col-span-3 space-y-2">
            <label htmlFor="code" className="text-sm font-medium text-gray-700">
              Custom Code (Optional)
            </label>
            <input
              id="code"
              type="text"
              placeholder="my-code"
              pattern="[A-Za-z0-9]{6,8}"
              title="6-8 alphanumeric characters"
              value={shortCode}
              onChange={(e) => setShortCode(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>

          <div className="md:col-span-2 flex items-end">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed h-[42px]"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  Shorten <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2 animate-in fade-in">
            <span>⚠️</span> {error}
          </div>
        )}

        {success && (
          <div className="p-3 bg-green-50 text-green-600 text-sm rounded-lg flex items-center gap-2 animate-in fade-in">
            <span>✅</span> Link created successfully!
          </div>
        )}
      </form>
    </div>
  )
}
