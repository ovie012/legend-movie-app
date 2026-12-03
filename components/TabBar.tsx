import React from 'react'
import { Image, ImageBackground, ImageSourcePropType, Pressable, StyleSheet, Text, View } from 'react-native'
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { images } from '@/constants/images'
import { icons } from '@/constants/icons'

// Height of the floating bar. Screens add bottom padding of at least
// TAB_BAR_SPACE so their last row is never hidden behind it.
export const TAB_BAR_HEIGHT = 60
export const TAB_BAR_SPACE = 120

const TAB_ICONS: Record<string, ImageSourcePropType> = {
  index: icons.home,
  search: icons.search,
  saved: icons.save,
  profile: icons.person,
}

const TabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  const insets = useSafeAreaInsets()

  return (
    <View
      pointerEvents='box-none'
      style={[styles.wrapper, { bottom: Math.max(insets.bottom, 16) + 8 }]}
    >
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key]
          const label = typeof options.title === 'string' ? options.title : route.name
          const focused = state.index === index
          const icon = TAB_ICONS[route.name] ?? icons.home

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            })
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params)
            }
          }

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              accessibilityRole='tab'
              accessibilityState={{ selected: focused }}
              accessibilityLabel={label}
              style={[styles.item, focused && styles.itemFocused]}
            >
              {focused ? (
                <ImageBackground
                  source={images.highlight}
                  resizeMode='stretch'
                  style={styles.pill}
                  imageStyle={styles.pillImage}
                >
                  <Image source={icon} tintColor='#151312' style={styles.icon} />
                  <Text style={styles.label} numberOfLines={1}>
                    {label}
                  </Text>
                </ImageBackground>
              ) : (
                <Image source={icon} tintColor='#A8B5DB' style={styles.icon} />
              )}
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    maxWidth: 480,
    height: TAB_BAR_HEIGHT,
    padding: 6,
    borderRadius: 999,
    backgroundColor: '#0f0D23',
    borderWidth: 1,
    borderColor: 'rgba(171, 139, 255, 0.12)',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
  },
  item: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemFocused: {
    flex: 1.7,
  },
  pill: {
    flex: 1,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderRadius: 999,
    overflow: 'hidden',
  },
  pillImage: {
    borderRadius: 999,
  },
  icon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  label: {
    marginLeft: 6,
    color: '#151312',
    fontSize: 15,
    fontWeight: '600',
    flexShrink: 1,
  },
})

export default TabBar
