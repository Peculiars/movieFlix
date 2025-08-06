import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { Tabs } from 'expo-router'
import React from 'react'
import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native'


const TabIcon = ({focused, icons, title}: any)=>{
   if (focused) {
         return (
        <ImageBackground source={images.highlight} className='flex flex-1 justify-center items-center flex-row overflow-hidden w-full min-w-[112px] min-h-16 rounded-full mt-4'>
            <Image source={icons} tintColor={'#151312'} className='size-5'/>
            <Text className='text-secondary text-base font-semibold ml-2'>{title}</Text>
        </ImageBackground>
    )
   }else {
        return (
            <View className='flex justify-center items-center rounded-full size-full mt-4'>
                <Image source={icons} className='size-5' tintColor={'#A8B5DB'}/>
            </View>
        )
   }
}
const _Layout = () => {
  return (
    <Tabs 
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {width: "100%", height: "100%", justifyContent: 'center', alignItems: 'center'},
        tabBarStyle: {backgroundColor: '#0F0D23', borderRadius: 50, marginHorizontal: 20, marginBottom: 36, height: 52, position: 'absolute', overflow: 'hidden', borderWidth: 1, borderColor: '#0f0d23'},
      }}
    >
        <Tabs.Screen 
            name='index' 
            options={{headerShown: false,
                title: 'Home', 
                tabBarIcon: ({focused}) => (
                  <TabIcon focused={focused} icons={icons.home} title='Home'/>
                )
            }} 
        />
        <Tabs.Screen 
            name='search' 
            options={{headerShown: false, 
                title: 'Search',
                tabBarIcon: ({focused}) => (
                    <TabIcon focused={focused} icons={icons.search} title='Search'/>
                )
            }}
        />
        <Tabs.Screen 
            name='saved' 
            options={{headerShown: false, 
            title: 'Saved',
            tabBarIcon: ({focused}) => (
                <TabIcon focused={focused} icons={icons.save} title='Saved'/>
            )
            }} 
        />
        <Tabs.Screen 
            name='profile' 
            options={{headerShown: false, 
            title: 'Profile',
            tabBarIcon: ({focused}) => (
                <TabIcon focused={focused} icons={icons.person} title='Profile'/>
            )
            }} 
        />
    </Tabs>
  )
}

export default _Layout

const styles = StyleSheet.create({})