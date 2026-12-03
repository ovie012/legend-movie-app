import { View, Text, Image, FlatList, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { images } from '@/constants/images'
import MovieCard from '@/components/MovieCard'
import { fetchMovies } from '@/services/api'
import useFetch from '@/services/useFetch'
import { icons } from '@/constants/icons'
import SearchBar from '@/components/SearchBar'
import { updateSearchCount } from '@/services/appwrite'
import { TAB_BAR_SPACE } from '@/components/TabBar'
import useResponsiveGrid, { GRID_GAP, MAX_CONTENT_WIDTH, SCREEN_PADDING } from '@/services/useResponsiveGrid'

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { columns, cardWidth } = useResponsiveGrid();

  const {
    data: movies,
    loading,
    error,
    refetch: loadMovies,
    reset,
  } = useFetch(() => fetchMovies({
    query: searchQuery
  }), false)

  useEffect(() => {

    const timeoutId = setTimeout (async () => {
      if (searchQuery.trim()) {
        await loadMovies();
      } else {
        reset();
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  useEffect(() => {
    if (movies?.length > 0 && movies?.[0]) {
      updateSearchCount(searchQuery, movies[0])
    }
  }, [movies]);

  return (
    <View className='flex-1 bg-primary'>
      <Image
        source={images.bg}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, width: '100%', height: 363, zIndex: 0 }}
        resizeMode='cover'
      />
      <FlatList
        key={`search-${columns}`}
        data={movies}
        renderItem={({ item }) => <MovieCard {...item} width={cardWidth} />}
        keyExtractor={(item) => item.id.toString()}
        numColumns={columns}
        columnWrapperStyle={{
          justifyContent: 'flex-start',
          gap: GRID_GAP,
          marginVertical: 8,
        }}
        contentContainerStyle={{
          width: '100%',
          maxWidth: MAX_CONTENT_WIDTH,
          alignSelf: 'center',
          paddingHorizontal: SCREEN_PADDING,
          paddingBottom: TAB_BAR_SPACE,
        }}
        keyboardShouldPersistTaps='handled'
        ListHeaderComponent={
          <>
            <View className='w-full flex-row justify-center mt-20 items-center'>
              <Image
                source={icons.logo}
                className='w-12 h-10'
              />
            </View>
            <View className='my-5'>
              <SearchBar
                placeHolder='Search movies ...'
                value={searchQuery}
                onChangeText={(text: string) => setSearchQuery(text)}
              />
            </View>
            {loading && (
              <ActivityIndicator size='large' color={"#AB8BFF"} className='my-3' />
            )}
            {error && (
              <Text className='text-red-500 px-5 my-3'>
                Error: {error.message}
              </Text>
            )}
            {!loading && !error && searchQuery.trim() && movies?.length > 0 && (
              <Text className='text-white text-xl font-bold mb-2'>
                Search Results for {' '}
                <Text className='text-accent'>{searchQuery}</Text>
              </Text>
            )}
          </>
        }
        ListEmptyComponent={
          !loading && !error ?(
            <View className='mt-10 px-5'>
              <Text className='text-gray-500 text-center mt-10'>
                {searchQuery.trim() ? 'No movies found' : 'Search for a movie'}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  )
}

export default Search
