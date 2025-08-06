import { icons } from '@/constants/icons'
import React from 'react'
import { Image, StyleSheet, TextInput, View } from 'react-native'

interface Props {
  onPress?: () => void
  placeholder: string
}

const Searchbar = ({onPress, placeholder}: Props) => {
    
  return (
    <View className='flex-row items-center bg-dark-200 rounded-full px-5 py-4 mt-5'>
      <Image source={icons.search} className='size-5' resizeMode='contain' tintColor={'#AB8BFF'} />
      <TextInput 
        onPress={onPress} 
        placeholder={placeholder} 
        className='flex-1 ml-2 text-white'
        value=''
        onChangeText={() => {}}
        placeholderTextColor='#A8B5DB'
      />
    </View>
  )
}

export default Searchbar

const styles = StyleSheet.create({})