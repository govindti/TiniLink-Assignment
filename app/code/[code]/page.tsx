import { notFound } from "next/navigation"
import { db } from "@/lib/db"
import { Header } from "@/components/layout/header"
import { ArrowLeft, MousePointer2, Clock, Calendar, Globe, Link2 } from "lucide-react"
import Link from "next/link"

interface PageProps {
  params: Promise<{
    code: string
  }>
}

export default async function StatsPage({ params }: PageProps) {
  const { code } = await params
  const link = await db.getLink(code)

  if (!link) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                <Link2 className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Link Statistics</h1>
                <p className="text-gray-500">
                  Detailed insights for <span className="font-mono text-blue-600 font-medium">/{code}</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex items-center gap-2 text-gray-500 mb-2">
                  <MousePointer2 className="h-4 w-4" />
                  <span className="text-sm font-medium">Total Clicks</span>
                </div>
                <p className="text-3xl font-bold text-gray-900">{link.totalClicks}</p>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex items-center gap-2 text-gray-500 mb-2">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm font-medium">Last Clicked</span>
                </div>
                <p className="text-lg font-medium text-gray-900">
                  {link.lastClicked ? new Date(link.lastClicked).toLocaleString() : "No clicks yet"}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 text-gray-500 mb-1">
                  <Globe className="h-4 w-4" />
                  <span className="text-sm font-medium">Original Destination</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-100 break-all text-gray-700 font-mono text-sm">
                  {link.originalUrl}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-gray-500 mb-1">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm font-medium">Created At</span>
                </div>
                <p className="text-gray-900">{new Date(link.createdAt).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
