import React from 'react'
import Image from 'next/image'
import snow from '@/public/assets/images/icon-snow.webp'
import storm from '@/public/assets/images/icon-storm.webp'
import sunny from '@/public/assets/images/icon-sunny.webp'
import drizzle from '@/public/assets/images/icon-drizzle.webp'
import fog from '@/public/assets/images/icon-fog.webp'
import rain from '@/public/assets/images/icon-rain.webp'
import overcast from '@/public/assets/images/icon-overcast.webp'
import partlyCloudy from '@/public/assets/images/icon-partly-cloudy.webp'
import { useWeather } from '@/context/SearchContext'






function DailyForecastDetails() {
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

  const iconMap = {
    'icon-snow.webp': snow,
    'icon-storm.webp': storm,
    'icon-sunny.webp': sunny,
    'icon-drizzle.webp': drizzle,
    'icon-fog.webp': fog,
    'icon-rain.webp': rain,
    'icon-overcast.webp': overcast,
    'icon-partly-cloudy.webp': partlyCloudy
  }

  const forecasts = weatherData.dailyForecast.map((forecast) => ({
    id: forecast.id,
    day: forecast.day,
    icon: iconMap[forecast.icon] || sunny,
    min: forecast.min,
    max: forecast.max
  }))  
  return (
    <div className='flex flex-col mt-8 '>
      <h1 className='font-semibold text-[20px] mb-5'>Daily forecast</h1>
      <div className='flex flex-row gap-x-4 w-full'>
      {forecasts.map(forecast=>(
        <div key={forecast.id} className='flex-1 flex flex-col bg-[#272540] rounded-xl px-4 py-6'>
          <h1 className='text-white font-medium text-[18px] text-center'>{forecast.day}</h1>
          <Image
            src={forecast.icon}
            width={60}
            height={60}
            alt="Weather Icon"
            className='self-center'
            />
          <div className='flex justify-between'>
            <h1 className='text-white font-medium text-[16px]'>{forecast.min}</h1>
            <h1 className='text-white font-medium text-[16px]'>{forecast.max}</h1>
          </div>
        </div>
      ))}
      </div>
    </div>
  )
}

export default DailyForecastDetails