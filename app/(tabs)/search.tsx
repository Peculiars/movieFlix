import MovieCard from '@/components/MovieCard'
import Searchbar from '@/components/Searchbar'
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { fetchMovies } from '@/services/api'
import useFetch from '@/services/useFetch'
import { useRouter } from 'expo-router'
import React from 'react'
import { ActivityIndicator, FlatList, Image, StyleSheet, View } from 'react-native'

const Search = () => {
  const router = useRouter()
  const {data: movies, loading: moviesLoading, error: moviesError} = useFetch(()=> fetchMovies({query: 'mard'}));

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute z-0 w-full" resizeMode='cover'/>
      <FlatList 
        data={movies} renderItem={({ item }) => (
          <MovieCard {...item}/>
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        columnWrapperStyle={{justifyContent: 'flex-start', gap: 20, paddingRight: 5, marginVertical:16}}
        contentContainerStyle={{paddingBottom: 100}}
        className="mt-2 pb-32"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <View className="flex-row w-full justify-center items-center mt-20 mb-5">
              <Image source={icons.logo} className="w-12 h-10 mx-auto"/>
            </View>
            <View className='my-5'>
                <Searchbar placeholder='Search for movies...' />
              </View>
              { moviesLoading && (
                <View className='flex-1 justify-center items-center'>
                  <ActivityIndicator size="large" color="#0000FF" />
                </View>
              )}
          </>
        }
      />
    </View>
  )
}

export default Search

const styles = StyleSheet.create({})