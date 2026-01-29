"use client"

import { useState } from "react"
import { Search, MapPin, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { motion } from "framer-motion"

interface SearchFormProps {
    onSearch: (data: { industry: string; location: string }) => void
    isLoading: boolean
}

export function SearchForm({ onSearch, isLoading }: SearchFormProps) {
    const [industry, setIndustry] = useState("")
    const [location, setLocation] = useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (industry && location) {
            onSearch({ industry, location })
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <Card className="w-full max-w-2xl mx-auto shadow-lg border-muted/40">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold text-center">Find Business Leads</CardTitle>
                    <CardDescription className="text-center">
                        Enter an industry and location to discover high-intent leads.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="industry">Industry</Label>
                                <div className="relative">
                                    <Briefcase className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="industry"
                                        placeholder="e.g. Dentists"
                                        className="pl-9"
                                        value={industry}
                                        onChange={(e) => setIndustry(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="location">Location</Label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="location"
                                        placeholder="e.g. New York, NY"
                                        className="pl-9"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                        <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                            {isLoading ? (
                                "Searching..."
                            ) : (
                                <>
                                    <Search className="mr-2 h-4 w-4" /> Generate Leads
                                </>
                            )}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </motion.div>
    )
}
