import { ActivityIndicator, FlatList, Image, ScrollView, Text, View } from "react-native";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import { useRouter } from "expo-router";
import useFetch from "@/services/useFetch";
import { fetchMovies } from "@/services/api";
import MovieCard from "@/components/MovieCard";
import { getTrendingMovies } from "@/services/appwrite";
import TrendingCard from "@/components/TrendingCard";
import { TAB_BAR_SPACE } from "@/components/TabBar";
import useResponsiveGrid, { GRID_GAP, MAX_CONTENT_WIDTH, SCREEN_PADDING } from "@/services/useResponsiveGrid";

export default function Index() {
  const router = useRouter();
  const { columns, cardWidth } = useResponsiveGrid();

  const {
    data: trendingMovies,
    loading: trendingLoading,
    error: trendingError
  } = useFetch(getTrendingMovies)

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError
  } = useFetch(() => fetchMovies({
    query: ''
  }))

  return (
    <View className="flex-1 bg-primary">
      <Image
        source={images.bg}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, width: '100%', height: 363, zIndex: 0 }}
        resizeMode="cover"
      />
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          minHeight: '100%',
          width: '100%',
          maxWidth: MAX_CONTENT_WIDTH,
          alignSelf: 'center',
          paddingHorizontal: SCREEN_PADDING,
          paddingBottom: TAB_BAR_SPACE,
        }}
      >
        <Image
          source={icons.logo}
          className="w-12 h-10 mt-20 mb-5 mx-auto"
        />
        {moviesLoading || trendingLoading ? (
          <ActivityIndicator
            size="large"
            color="#AB8BFF"
            className="mt-10 self-center"
          />
        ) : moviesError ? (
          <Text className="text-red-500 text-center mt-10 px-5">Error: {moviesError?.message || trendingError?.message}</Text>
        ) : (
        <View className="flex-1 mt-5">
          <SearchBar
            onPress={() => router.push('/search')}
            placeHolder="Search for a Movie"
          />
          {trendingMovies && trendingMovies.length > 0 &&
            <View className="mt-10">
              <Text className="text-lg text-white font-bold mb-3">Trending Movies</Text>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                ItemSeparatorComponent={() => <View className="w-6" />}
                className="mb-4 mt-3"
                data={trendingMovies}
                renderItem={({ item, index }) => (
                  <TrendingCard
                    movie={item}
                    index={index}
                  />
                )}
                keyExtractor={(item) => item.movie_id.toString()}
              />
            </View>
          }
          <Text className="text-lg text-white font-bold mt-5 mb-3">Latest Movies</Text>
          <FlatList
            key={`latest-${columns}`}
            data={movies}
            renderItem={({ item }) => (
              <MovieCard
                {...item}
                width={cardWidth}
              />
            )}
            keyExtractor={(item) => item.id.toString()}
            numColumns={columns}
            columnWrapperStyle={{
              justifyContent: 'flex-start',
              gap: GRID_GAP,
              marginBottom: 16,
            }}
            className="mt-2"
            scrollEnabled={false}
          />
        </View>
        )}
      </ScrollView>
    </View>
  );
}
