# Legend Movie App 🎬

A cross-platform (iOS & Android) movie discovery app built with **React Native** and **Expo**.

Browse the latest movies, search the TMDB catalogue, open detailed movie pages, and see what's **trending**. Trending is calculated from real user searches, which are stored in Appwrite.

## Features

- **Latest movies** feed from the TMDB API
- **Search** with live results
- **Trending movies** ranked by how often users search for them (Appwrite database)
- **Movie details** page using dynamic routes (`/movies/[id]`)
- **Tab navigation**: Home, Search, Saved, Profile, with a custom floating tab bar
- **Responsive layout**: the poster grid goes from 3 to 6 columns as the screen widens, and the details page puts the poster beside the info on tablets and the web
- Custom reusable components: `MovieCard`, `TrendingCard`, `SearchBar`
- A reusable `useFetch` hook for loading, error and refetch states

## Tech stack

| Area | Tools |
|---|---|
| Framework | React Native 0.81, Expo SDK 54 |
| Routing | Expo Router (file-based), React Navigation bottom tabs |
| Language | TypeScript |
| Styling | NativeWind (Tailwind CSS for React Native) |
| Backend | Appwrite (search analytics / trending) |
| Data | TMDB REST API |

## Project structure

```
app/
  (tabs)/        # Home, Search, Saved, Profile tabs
  movies/[id].tsx  # Movie details (dynamic route)
components/      # MovieCard, TrendingCard, SearchBar
services/        # TMDB API, Appwrite client, useFetch hook
constants/ interfaces/ types/
```

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the project root:
   ```
   EXPO_PUBLIC_MOVIE_API_KEY=your_tmdb_read_access_token
   EXPO_PUBLIC_APPWRITE_PROJECT_ID=your_project_id
   EXPO_PUBLIC_APPWRITE_DATABASE_ID=your_database_id
   EXPO_PUBLIC_APPWRITE_COLLECTION_ID=your_collection_id
   ```
   Optional: `EXPO_PUBLIC_APPWRITE_ENDPOINT` (defaults to `https://nyc.cloud.appwrite.io/v1`). Use the endpoint shown in your Appwrite project settings if your project is in another region.

   Appwrite is optional. Without it (or if it's unreachable) the app still works and simply hides the Trending row.

   **Appwrite setup** (one database, one collection):

   | Attribute | Type | Required |
   |---|---|---|
   | `searchTerm` | String (size 255) | Yes |
   | `movie_id` | Integer | Yes |
   | `title` | String (size 255) | Yes |
   | `count` | Integer | Yes |
   | `poster_url` | URL | Yes |

   Collection permissions: role **Any** with **Read**, **Create** and **Update**.
3. Start the app:
   ```bash
   npx expo start
   ```
   Then open it in **Expo Go** on your phone, or in an Android emulator or iOS simulator.

## Author

**Emonefe Ovie Ezekiel** · [Portfolio](https://legenddev-phi.vercel.app) · [GitHub](https://github.com/ovie012) · [LinkedIn](https://www.linkedin.com/in/ovieemonefe/)
