'use client'
import React, { createContext, useState, useContext, useEffect } from 'react'
import { getCityByName, getWeatherForCity } from '@/data/mockCitiesData'

const WeatherContext = createContext()

export const useWeather = () => {
    const context = useContext(WeatherContext)
    if (!context) {
        throw new Error('useWeather must be used within a WeatherProvider')
    }
    return context
}

export const WeatherProvider = ({ children }) => {
    const [selectedCity, setSelectedCity] = useState(null)
    const [weatherData, setWeatherData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    // Load weather data when a city is selected
    const selectCity = (cityName) => {
        setLoading(true)
        setError(null)

        try {
            const city = getCityByName(cityName)
            if (city) {
                setSelectedCity(city)
                const weather = getWeatherForCity(city.id)
                setWeatherData(weather)
            } else {
                setError(`City "${cityName}" not found`)
                setSelectedCity(null)
                setWeatherData(null)
            }
        } catch (err) {
            setError('Failed to load weather data')
            setSelectedCity(null)
            setWeatherData(null)
        } finally {
            setLoading(false)
        }
    }

    // Load default city on mount (Berlin)
    useEffect(() => {
        selectCity('Berlin')
    }, [])

    const value = {
        selectedCity,
        weatherData,
        loading,
        error,
        selectCity
    }

    return (
        <WeatherContext.Provider value={value}>
            {children}
        </WeatherContext.Provider>
    )
}