import React from 'react'
import Image from 'next/image'
import todayLargeImage from '@/public/assets/images/bg-today-large.svg'
import sunnyImage from '@/public/assets/images/icon-sunny.webp'
import { useWeather } from '@/context/SearchContext'
import { formatTemperatureValue, getTemperatureUnit } from '@/utils/temperatureConverter'


function LargeTodayComponent() {
    const {selectedCity, weatherData, units} = useWeather()

    const today = new Date();
    const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
    });

console.log(formattedDate);
// Output: Friday, November 7, 2025

    

    if (!selectedCity || !weatherData) {
        return (
            <div className='relative w-full'>
                <Image
                    src={todayLargeImage}
                    width={800}
                    height={286}
                    alt="Weather Logo"
                    className='w-full h-auto'
                />
                <div className='absolute inset-0 flex items-center justify-center'>
                    <h1 className='font-medium text-[24px] text-gray-400'>Loading weather data...</h1>
                </div>
            </div>
        )
    }
    console.log(weatherData.location.name)

  return (
    <div className='relative w-full'>
        <Image
        src={todayLargeImage}
        width={800}
        height={286}
        alt="Weather Logo"
        className='w-full h-auto'
        />
        <div className='absolute inset-0 flex items-center justify-between px-6 py-8'>
            <div className='flex flex-col'>
                <h1 className='font-bold text-[28px]'>{`${weatherData.location.name}, ${weatherData.location.country}`}</h1>
                <h1 className='font-medium text-[18px]'>{formattedDate}</h1>
            </div>
            <div className='flex items-center'>
                <div className='w-[120px] h-[120px] relative'>
                    <Image
                        src={sunnyImage}
                        width={120}
                        height={120}
                        alt="Sunny Logo"
                        className="object-cover"
                        />
                </div>
                <h1 className='font-semibold italic text-[96px] whitespace-nowrap'>
                    {formatTemperatureValue(weatherData.current.temperature, units.temperature)}{getTemperatureUnit(units.temperature)}
                </h1>
            </div>
        </div>
    </div>
  )
}

export default LargeTodayComponent