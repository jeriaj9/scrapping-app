import axios from "axios";

const GOOGLE_PLACES_API_KEY = process.env.GOOGLE_PLACES_API_KEY;
const PLACES_API_URL = "https://places.googleapis.com/v1/places:searchText";

export interface GooglePlace {
    name: string;
    formattedAddress: string;
    websiteUri?: string;
    nationalPhoneNumber?: string;
    rating?: number;
    userRatingCount?: number;
    types?: string[];
    location?: {
        latitude: number;
        longitude: number;
    };
}

export async function searchBusinesses(
    industry: string,
    location: string
): Promise<GooglePlace[]> {
    if (!GOOGLE_PLACES_API_KEY) {
        console.warn("GOOGLE_PLACES_API_KEY is not set. Returning mock data.");
        return []; // Or throw error, but for now safe fail
    }

    const textQuery = `${industry} in ${location}`;

    try {
        const response = await axios.post(
            PLACES_API_URL,
            {
                textQuery,
                // Field masking to only request what we need (cost optimization)
                languageCode: "en",
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    "X-Goog-Api-Key": GOOGLE_PLACES_API_KEY,
                    // FieldMask is critical for v1 API
                    "X-Goog-FieldMask":
                        "places.name,places.formattedAddress,places.websiteUri,places.nationalPhoneNumber,places.rating,places.userRatingCount,places.types,places.location",
                },
            }
        );

        const places = response.data.places || [];

        return places.map((place: any) => ({
            name: place.name.text || place.displayName?.text || place.name, // v1 API structure can be tricky, verifying mapping
            formattedAddress: place.formattedAddress,
            websiteUri: place.websiteUri,
            nationalPhoneNumber: place.nationalPhoneNumber,
            rating: place.rating,
            userRatingCount: place.userRatingCount,
            types: place.types,
            location: place.location ? {
                latitude: place.location.latitude,
                longitude: place.location.longitude
            } : undefined
        }));
    } catch (error) {
        console.error("Error fetching from Google Places API:", error);
        if (axios.isAxiosError(error) && error.response) {
            console.error("API Response:", error.response.data);
        }
        throw new Error("Failed to fetch businesses from Google Places");
    }
}
