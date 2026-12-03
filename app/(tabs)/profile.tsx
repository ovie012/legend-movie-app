import { View, Text, Image } from 'react-native'
import React from 'react'
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'

const profile = () => {
  return (
    <View className='bg-primary flex-1 px-10'>
      <Image
        source={images.bg}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, width: '100%', height: 363 }}
        resizeMode='cover'
      />
      <View className='flex justify-center items-center flex-1 flex-col gap-5'>
        <Image 
          source={icons.person}
          style={{ width: 40, height: 40 }}
          resizeMode='contain'
          tintColor={'#fff'}
        />
        <Text className='text-white text-lg font-bold'>Profile</Text>
        <Text className='text-gray-500 text-base text-center'>
          Sign-in and your watch history are coming soon.
        </Text>
      </View>
    </View>
  )
}

export default profile