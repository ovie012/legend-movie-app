//track the searches made by a user
import { Client, Databases, ID, Query } from "react-native-appwrite"

const ENDPOINT = process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT || "https://nyc.cloud.appwrite.io/v1";
const PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID;
const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID;

// Trending is an extra: if Appwrite isn't set up (or is unreachable),
// the rest of the app keeps working and the Trending row is simply hidden.
const isConfigured = Boolean(PROJECT_ID && DATABASE_ID && COLLECTION_ID);

const database = isConfigured
    ? new Databases(new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID!))
    : null;

export const updateSearchCount = async (query: string, movie: Movie) => {
    if (!database || !query.trim()) return;

    try {
        const result = await database.listDocuments(DATABASE_ID!, COLLECTION_ID!, [
            Query.equal('searchTerm', query)
        ]);

        if (result.documents.length > 0) {
            const existingMovie = result.documents[0];

            await database.updateDocument(
                DATABASE_ID!,
                COLLECTION_ID!,
                existingMovie.$id,
                {
                    count: existingMovie.count + 1,
                }
            )
        } else {
            await database.createDocument(
                DATABASE_ID!,
                COLLECTION_ID!,
                ID.unique(),
                {
                    searchTerm: query,
                    movie_id: movie.id,
                    title: movie.title,
                    count: 1,
                    poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                }
            )
        }
    } catch (error) {
        // Never break search because analytics failed.
        console.warn("Could not update search count:", error);
    }
}

export const getTrendingMovies = async (): Promise<TrendingMovie[] | undefined> => {
    if (!database) return undefined;

    try {
        const result = await database.listDocuments(DATABASE_ID!, COLLECTION_ID!, [
            Query.limit(20),
            Query.orderDesc('count')
        ])

        // Different searches ("batman", "the batman") can point to the same
        // movie: show each movie once.
        const seen = new Set<number>();
        const unique = (result.documents as unknown as TrendingMovie[]).filter((movie) => {
            if (seen.has(movie.movie_id)) return false;
            seen.add(movie.movie_id);
            return true;
        });

        return unique.slice(0, 5);
    } catch (error) {
        console.warn("Could not load trending movies:", error);
        return undefined;
    }
}
