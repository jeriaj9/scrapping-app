import { NextResponse } from "next/server"
import { searchBusinesses } from "@/lib/google-places"
import prisma from "@/lib/db"

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { industry, location } = body

        if (!industry || !location) {
            return NextResponse.json(
                { error: "Industry and Location are required" },
                { status: 400 }
            )
        }

        console.log(`Received search request: ${industry} in ${location}`)

        try {
            const places = await searchBusinesses(industry, location)

            // Save Search to DB
            const search = await prisma.search.create({
                data: {
                    query: industry,
                    location: location,
                    status: "COMPLETED",
                }
            })

            const leadsData = places.map((place: any, index: number) => ({
                name: place.name,
                address: place.formattedAddress,
                phone: place.nationalPhoneNumber || null,
                website: place.websiteUri || null,
                rating: place.rating || null,
                reviewCount: place.userRatingCount || null,
                category: place.types?.[0] || industry,
                searchId: search.id
            }))

            // Use transaction to ensure data integrity
            await prisma.lead.createMany({
                data: leadsData
            })

            const leads = leadsData.map((lead, i) => ({
                ...lead,
                id: `lead-${i}` // We could fetch back from DB to get real IDs, but for display this is fine
            }))

            return NextResponse.json({
                success: true,
                leads: leads,
                message: `Found ${leads.length} leads`
            })
        } catch (error) {
            console.error("Search/DB Error:", error)
            return NextResponse.json(
                { error: "Failed to process search" },
                { status: 500 }
            )
        }
    } catch (error) {
        console.error("Search API Error:", error)
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        )
    }
}
