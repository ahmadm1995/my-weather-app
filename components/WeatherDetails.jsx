import React from 'react'
import { useWeather } from '@/context/SearchContext'
import { convertWindSpeed, convertPrecipitation } from '@/utils/weatherDataConverter'
import { formatTemperatureValue, getTemperatureUnit } from '@/utils/temperatureConverter'


function WeatherDetails() {
   const {selectedCity, weatherData, units} = useWeather()
   
   if (!selectedCity || !weatherData) {
           return (
               <div className='relative'>
                   
                   <div className='absolute inset-0 flex items-center justify-center'>
                       <h1 className='font-medium text-[24px] text-gray-400'>Loading weather data...</h1>
                   </div>
               </div>
           )
       }
    
    // Get current weather data
    const currentWindSpeed = weatherData.current.windspeed || weatherData.daily.windspeed_max[0]
    const currentPrecipitation = weatherData.daily.precipitation_sum[0] || 0
    const currentHumidity = weatherData.hourly.humidity[new Date().getHours()] || 50

    // Calculate feels like temperature (simplified formula)
    const currentTemp = weatherData.current.temperature
    const feelsLike = Math.round(currentTemp) // Can be enhanced with wind chill/heat index calculation




  // Convert values based on selected units
  const windSpeed = convertWindSpeed(currentWindSpeed, units.windSpeed)
  const windUnit = units.windSpeed === 'mph' ? 'mph' : 'km/h'

  const precipitation = convertPrecipitation(currentPrecipitation, units.precipitation)
  const precipUnit = units.precipitation === 'Inches (in)' ? 'in' : 'mm'

  const weatherInformation = [
    {id: 1, title: 'Feels Like', value: `${formatTemperatureValue(feelsLike, units.temperature)}${getTemperatureUnit(units.temperature)}` },
    {id: 2, title: 'Humidity', value: `${currentHumidity}%` },
    {id: 3, title: 'Wind', value: `${windSpeed} ${windUnit}`},
    {id: 4, title: 'Precipitation', value: `${precipitation} ${precipUnit}`} ,
  ]


  return (
    <div className='flex mt-8 gap-x-6 w-full'>
        {weatherInformation.map(weather => (
            <div key={weather.id} className='flex-1 flex flex-col bg-[#272540] rounded-xl pl-7 py-7'>
                <h1 className='text-white font-medium text-[18px]'>{weather.title}</h1>
                <h1 className='font-light text-[32px]'>{weather.value}</h1>
            </div>
        ))}
    </div>
  )
}

export default WeatherDetails