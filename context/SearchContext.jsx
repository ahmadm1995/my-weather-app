'use client'
import React , {createContext, useContext, useEffect, useState} from "react";
import { getWeatherByCity } from "@/utils/weatherAPI";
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
    const [units, setUnits] = useState({
        temperature: 'Celsius (°C)',
        windSpeed: 'km/h',
        precipitation: 'Millimeters (mm)'
    })

    const testWeatherAPI = async (term) => {
      try {
        const weatherData = await getWeatherByCity(term)
        // console.log('Weather data for location: ', weatherData.location)
        // console.log('Current weather data for term ', weatherData.current)
        // console.log('Hourly Weather ', weatherData.hourly)
        setSelectedCity(weatherData)
        return weatherData
      } catch (error){
          console.error('Error fetching weather: ', error)
          throw error
      }
      
    }

    const handleSearch = async (term) => {
        setLoading(true)
        setError(null)

        try {
            
            const weather = await testWeatherAPI(term)
            const cityName = weather?.location?.name
            
            if(cityName){
                setSelectedCity(cityName)
                setWeatherData(weather)
                console.log("✅ City:", cityName);
                console.log("✅ Weather:", weather);
               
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

    const handleUnitChange = (unitType, value) => {
        setUnits(prevUnits => ({
            ...prevUnits,
            [unitType]: value
        }))
    }

    const value = {
        selectedCity,
        weatherData,
        loading,
        error,
        handleSearch,
        units,
        handleUnitChange
    }

    return (
        <SearchContext.Provider value = {value}>
            {children}
        </SearchContext.Provider>
    )
}