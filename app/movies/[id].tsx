import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import React from 'react'
import { router, useLocalSearchParams } from 'expo-router'
import useFetch from '@/services/useFetch'
import { fetchMovieDetails } from '@/services/api'
import { icons } from '@/constants/icons'

interface MovieInfoProps {
  label: string;
  value?: string | number | null;
}

const MovieInfo = ({ label, value }: MovieInfoProps) => (
  <View className='flex-col items-start justify-center mt-5'>
    <Text className='text-light-200 font-normal text-sm'>
      {label}
    </Text>
    <Text className='text-light-100 font-bold text-sm mt-2'>
      {value || 'N/A'}
    </Text>
  </View>
)

const MovieDetails = () => {
  const { id } = useLocalSearchParams();
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = width >= 768;

  const { data: movie, loading, error } = useFetch(() => fetchMovieDetails(id as string));

  const toMillions = (amount?: number) =>
    amount ? `$${(amount / 1_000_000).toFixed(1)} million` : 'N/A';

  if (loading || !movie) {
    return (
      <View className='bg-primary flex-1 justify-center items-center px-5'>
        {loading ? (
          <ActivityIndicator size='large' color='#AB8BFF' />
        ) : (
          <Text className='text-red-500 text-center'>
            {error?.message ?? 'Could not load this movie.'}
          </Text>
        )}
        <TouchableOpacity
          style={{ marginTop: 32, backgroundColor: '#AB8BFF', borderRadius: 8, paddingHorizontal: 24, paddingVertical: 12 }}
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        >
          <Text className='text-white font-semibold'>Go Back</Text>
        </TouchableOpacity>
      </View>
    )
  }

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

  const details = (
    <View className='flex-col items-start justify-center flex-1'>
      <Text className='text-white font-bold' style={{ fontSize: isWide ? 30 : 20 }}>
        {movie.title}
      </Text>
      <Text className='text-light-200 text-sm mt-2'>
        {[movie.release_date?.split('-')[0], movie.runtime ? `${movie.runtime}m` : null]
          .filter(Boolean)
          .join('  •  ')}
      </Text>
      <View className='flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2'>
        <Image 
          source={icons.star}
          className='size-4'
        />
        <Text className='text-white font-bold text-sm'>{Math.round(movie.vote_average ?? 0)} / 10</Text>
        <Text className='text-light-200 text-sm'>({movie.vote_count} votes)</Text>
      </View>
      <MovieInfo label='Overview' value={movie.overview} />
      <MovieInfo label='Genres' value={movie.genres?.map((g) => g.name).join(' - ') || 'N/A'} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 40 }}>
        <MovieInfo label='Budget' value={toMillions(movie.budget)}/>
        <MovieInfo label='Revenue' value={toMillions(movie.revenue)}/>
      </View>
      <MovieInfo 
        label='Production Companies' 
        value={movie.production_companies?.map((c) => c.name).join(' - ') || 'N/A'}
      />
    </View>
  );

  const posterUri = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://placehold.co/400x600/1a1a1a/ffffff.png?text=No+Poster';

  return (
    <View className='bg-primary flex-1'>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 100 + insets.bottom,
        }}
      >
        {isWide ? (
          // Tablet / desktop: poster beside the details.
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'flex-start',
              width: '100%',
              maxWidth: 1000,
              alignSelf: 'center',
              columnGap: 32,
              paddingHorizontal: 20,
              paddingTop: 48,
            }}
          >
            <Image
              source={{ uri: posterUri }}
              style={{
                width: Math.min(320, width * 0.35),
                aspectRatio: 2 / 3,
                borderRadius: 12,
                backgroundColor: '#221f3d',
              }}
              resizeMode='cover'
            />
            {details}
          </View>
        ) : (
          // Phone: full-width poster on top.
          <>
            <Image
              source={{ uri: posterUri }}
              className='w-full bg-dark-100'
              style={{ height: Math.min(width * 1.5, height * 0.7, 600) }}
              resizeMode='cover'
            />
            <View className='mt-5 px-5'>
              {details}
            </View>
          </>
        )}
      </ScrollView>

      <View
        pointerEvents='box-none'
        className='absolute left-0 right-0 items-center px-5 z-50'
        style={{ bottom: Math.max(insets.bottom, 12) + 8 }}
      >
        <TouchableOpacity 
          className='w-full bg-accent rounded-lg py-3.5 flex flex-row items-center justify-center'
          style={{ maxWidth: 600 }}
          onPress={goBack}
          accessibilityRole='button'
        >
          <Image 
            source={icons.arrow}
            className='size-5 mr-1 mt-0.5 rotate-180'
            tintColor={"#fff"}
          />
          <Text
            className='text-white font-semibold text-base'
          >
            Go Back
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default MovieDetails;
