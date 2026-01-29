"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Globe, Phone, Star } from "lucide-react"

export interface Lead {
    id: string
    name: string
    address: string | null
    phone: string | null
    website: string | null
    rating: number | null
    reviewCount: number | null
    category: string | null
}

interface LeadTableProps {
    leads: Lead[]
}

export function LeadTable({ leads }: LeadTableProps) {
    if (leads.length === 0) {
        return (
            <div className="text-center p-8 text-muted-foreground border rounded-lg bg-muted/10">
                No leads found yet. Start a search to see results.
            </div>
        )
    }

    return (
        <div className="rounded-md border shadow-sm bg-card">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[250px]">Business Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>Rating</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {leads.map((lead) => (
                        <TableRow key={lead.id}>
                            <TableCell className="font-medium">
                                <div>{lead.name}</div>
                                {lead.website && (
                                    <a
                                        href={lead.website}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-xs text-blue-500 hover:underline flex items-center mt-1"
                                    >
                                        <Globe className="h-3 w-3 mr-1" /> Website
                                    </a>
                                )}
                            </TableCell>
                            <TableCell>
                                <Badge variant="secondary">{lead.category || "N/A"}</Badge>
                            </TableCell>
                            <TableCell className="text-sm max-w-[200px] truncate" title={lead.address || ""}>
                                {lead.address || "N/A"}
                            </TableCell>
                            <TableCell>
                                {lead.phone ? (
                                    <div className="flex items-center text-sm">
                                        <Phone className="h-3 w-3 mr-1 text-muted-foreground" />
                                        {lead.phone}
                                    </div>
                                ) : (
                                    <span className="text-muted-foreground">-</span>
                                )}
                            </TableCell>
                            <TableCell>
                                {lead.rating ? (
                                    <div className="flex items-center">
                                        <Star className="h-3 w-3 text-yellow-500 mr-1 fill-yellow-500" />
                                        <span className="font-medium">{lead.rating}</span>
                                        <span className="text-xs text-muted-foreground ml-1">({lead.reviewCount})</span>
                                    </div>
                                ) : (
                                    <span className="text-muted-foreground">-</span>
                                )}
                            </TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="sm" asChild>
                                    <a href={`https://www.google.com/search?q=${encodeURIComponent(lead.name + " " + lead.address)}`} target="_blank" rel="noreferrer">
                                        <ExternalLink className="h-4 w-4" />
                                    </a>
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}
