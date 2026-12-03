import { View, Image, TextInput, Pressable, Platform } from 'react-native'
import React from 'react'
import { icons } from '@/constants/icons';

interface SearchBarProps {
    onPress?: () => void;
    placeHolder: string;
    value?: string;
    onChangeText?: (text: string) => void;
}

const SearchBar = ({ onPress, placeHolder, value, onChangeText }: SearchBarProps) => {
  // With onPress (and no onChangeText) the bar is a shortcut to the Search
  // tab: a button that looks like an input, so taps work on every platform.
  const isShortcut = Boolean(onPress && !onChangeText);

  const content = (
    <View
        className='flex-row items-center bg-dark-200 rounded-full px-5 py-4'
    >
        <Image
            source={icons.search}
            className='size-5'
            resizeMode='contain'
            tintColor="#AB8BFF"
        />
        <TextInput
            placeholder={placeHolder}
            value={value}
            onChangeText={onChangeText}
            editable={!isShortcut}
            pointerEvents={isShortcut ? 'none' : 'auto'}
            placeholderTextColor="#A8B5DB"
            className='flex-1 ml-2 text-white'
            // The rounded bar already shows where you type; hide the
            // browser's square focus outline on web.
            style={Platform.OS === 'web' ? { outlineWidth: 0 } : undefined}
            autoCorrect={false}
            returnKeyType='search'
        />
    </View>
  );

  if (isShortcut) {
    return (
      <Pressable onPress={onPress} accessibilityRole='search' accessibilityLabel={placeHolder}>
        {content}
      </Pressable>
    );
  }

  return content;
}

export default SearchBar;
