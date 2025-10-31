'use client'
import React , {createContext, useContext, useEffect, useState} from "react";
import { mockCities, getCityByName, getWeatherForCity } from "@/data/mockCitiesData";
export const SearchContext = createContext()

export const useWeather = () => {
    const context = useContext(SearchContext)
    if(!context){
        throw new Error('useWeather must be used within a WeatherProvider')
    }
    return context
}

export function SearchProvider({children}){
    const [selectedCity, setSelectedCity] = useState(null)
    const [weatherData, setWeatherData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const handleSearch = (term) => {
        setLoading(true)
        setError(null)

        try {
            const city = getCityByName(term)
            if(city){
                setSelectedCity(city)
                
                const weather = getWeatherForCity(city.id)
                setWeatherData(weather)
               
            } else {
                setError(`City "${term}" not found`)
                setSelectedCity(null)
                setWeatherData(null)
            }
        } catch (err) {
            setError("Failed to load weather data")
            setSelectedCity(null)
            setWeatherData(null)
        } finally {
            setLoading(false)

        }
    }

    useEffect(()=> {
        handleSearch('Berlin')
    },[])

    const value = {
        selectedCity,
        weatherData,
        loading,
        error,
        handleSearch
    }

    return (
        <SearchContext.Provider value = {value}>
            {children}
        </SearchContext.Provider>
    )
}