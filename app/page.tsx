import { LinkList } from "@/components/dashboard/link-list"
import { CreateLinkForm } from "@/components/dashboard/create-form"
import { Header } from "@/components/layout/header"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Create New Link</h2>
            <CreateLinkForm />
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Your Links</h2>
            <LinkList />
          </section>
        </div>
      </main>
      <footer
        className="py-6 sm:py-8 px-6 sm:px-8 lg:px-12 border-t border-border relative"
      >
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted-foreground text-sm sm:text-base">
            © {new Date().getFullYear()} Govind Tiwari. Built with Next.js and Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  )
}
