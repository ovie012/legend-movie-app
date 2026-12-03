import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { Link } from 'expo-router';
import { icons } from '@/constants/icons';

type MovieCardProps = Movie & {
    // Card width in pixels from useResponsiveGrid. Falls back to 30%.
    width?: number;
};

const MovieCard = ({ id, title, poster_path, vote_average, release_date, width }: MovieCardProps) => {
  return (
    <Link href={`/movies/${id}`} asChild>
        <TouchableOpacity style={{ width: width ?? '30%' }}>
            <Image
                source={{
                    uri: poster_path
                    ? `https://image.tmdb.org/t/p/w500${poster_path}`
                    : 'https://placehold.co/400x600/1a1a1a/ffffff.png?text=No+Poster'
                }}
                className='w-full rounded-lg bg-dark-100'
                style={{ aspectRatio: 2 / 3 }}
                resizeMode='cover'
            />
            <Text className='text-sm font-bold text-white mt-2' numberOfLines={1}>{title}</Text>
            <View className='flex-row items-center justify-start gap-x-1'>
                <Image
                    source={icons.star}
                    className='size-4'
                />
                <Text className='text-xs text-white font-bold uppercase'>{Math.round(vote_average / 2)}</Text>
            </View>
            <View className='flex-row items-center justify-between'>
                <Text className='text-xs text-light-300 font-medium mt-1'>{release_date?.split('-')[0]}</Text>
            </View>
        </TouchableOpacity>
    </Link>
  )
}

export default MovieCard;
