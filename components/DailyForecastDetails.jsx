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
import { formatTemperatureValue, getTemperatureUnit } from '@/utils/temperatureConverter'






function DailyForecastDetails() {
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

  const weatherCodeToIcon = {
  0: sunny, // Clear sky
  1: partlyCloudy,
  2: partlyCloudy,
  3: overcast,
  45: fog,
  48: fog,
  51: drizzle,
  53: drizzle,
  55: drizzle,
  61: rain,
  63: rain,
  65: storm,
  71: snow,
  73: snow,
  75: snow,
  80: rain,
  81: rain,
  82: storm,
  95: storm,
  99: storm,
};

const getDayName = (dateStr) => {
  // Add 'T12:00:00' to ensure it's noon, avoiding timezone issues
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long' });
};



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

  const daily = weatherData.daily
  const hourly = weatherData.hourly

  const forecasts = daily.time.slice(1).map((date,i) => ({
    id: i,
    day: getDayName(date),
    icon: weatherCodeToIcon[daily.weathercode[i+1]] || sunny,
    min: formatTemperatureValue(daily.temperature_min[i+1], units.temperature),
    max: formatTemperatureValue(daily.temperature_max[i+1], units.temperature)
  })) 

  const dailyForecasts = hourly.time.map((date,i) => ({
    id: i,
    day: date,
    temperature: formatTemperatureValue(hourly.temperature[i],units.temperature)
  }))
  console.log(dailyForecasts)  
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
          <div className='flex justify-between gap-x-2'>
            <h1 className='text-white font-medium text-[16px]'>{forecast.min}{getTemperatureUnit(units.temperature)}</h1>
            <h1 className='text-white font-medium text-[16px]'>{forecast.max}{getTemperatureUnit(units.temperature)}</h1>
          </div>
        </div>
      ))}
      </div>
    </div>
  )
}

export default DailyForecastDetails