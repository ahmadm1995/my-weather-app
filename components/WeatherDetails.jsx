import React from 'react'
import { useWeather } from '@/context/SearchContext'


function WeatherDetails() {
   const {selectedCity, weatherData} = useWeather()
   
   if (!selectedCity || !weatherData) {
           return (
               <div className='relative'>
                   
                   <div className='absolute inset-0 flex items-center justify-center'>
                       <h1 className='font-medium text-[24px] text-gray-400'>Loading weather data...</h1>
                   </div>
               </div>
           )
       }



  const weatherInformation = [
    {id: 1, title: 'Feels Like', value: weatherData.details[0].value },
    {id: 2, title: 'Humidity', value: weatherData.details[1].value },
    {id: 3, title: 'Wind', value: weatherData.details[2].value },
    {id: 4, title: 'Precipitation', value: weatherData.details[3].value },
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