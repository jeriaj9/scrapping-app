"use client"

import { useState } from "react"
import { SearchForm } from "@/components/dashboard/search-form"
import { LeadTable, Lead } from "@/components/dashboard/lead-table"
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner"

export default function Dashboard() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleSearch = async (data: { industry: string; location: string }) => {
    setIsLoading(true)
    toast.info(`Searching for ${data.industry} in ${data.location}...`)

    // Simulate API call for now
    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error("Search failed")
      }

      const result = await response.json()

      if (result.success && result.leads) {
        setLeads(result.leads)
        toast.success(result.message)
      } else {
        toast.info("Search started. Check back later for results.") // Fallback if we switch to async later
      }

      setIsLoading(false)

    } catch (error) {
      console.error(error)
      toast.error("Failed to fetch leads")
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              LeadGen Pro
            </span>
          </div>
          <div className="flex items-center gap-4">
            {/* Future: User Profile */}
            <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-700"></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <section className="py-8">
          <SearchForm onSearch={handleSearch} isLoading={isLoading} />
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200">
              Results
            </h2>
            {leads.length > 0 && (
              <span className="text-sm text-muted-foreground">
                Showing {leads.length} leads
              </span>
            )}
          </div>
          <LeadTable leads={leads} />
        </section>
      </main>
      <Toaster position="top-right" />
    </div>
  )
}
