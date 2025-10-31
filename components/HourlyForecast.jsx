import React, { use, useEffect, useState } from 'react'
import Image from 'next/image'
import dropdownImage from '@/public/assets/images/icon-dropdown.svg'
import snow from '@/public/assets/images/icon-snow.webp'
import storm from '@/public/assets/images/icon-storm.webp'
import sunny from '@/public/assets/images/icon-sunny.webp'
import drizzle from '@/public/assets/images/icon-drizzle.webp'
import fog from '@/public/assets/images/icon-fog.webp'
import rain from '@/public/assets/images/icon-rain.webp'
import overcast from '@/public/assets/images/icon-overcast.webp'
import partlyCloudy from '@/public/assets/images/icon-partly-cloudy.webp'
import DayDropdown from './DayDropdown'
import { useWeather } from '@/context/SearchContext'
import { getHourlyForecastByDay } from '@/data/mockCitiesData'

function HourlyForecast() {
    const {selectedCity} = useWeather()
    const [selectedDay, setSelectedDay] = useState('Select Day');
    const [filteredHourly, setFilteredHourly] = useState([])

    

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
    const dayMap = {
        Monday: 'Mon',
        Tuesday: 'Tue',
        Wednesday: 'Wed',
        Thursday: 'Thu',
        Friday: 'Fri',
        Saturday: 'Sat',
        Sunday: 'Sun',
        Today: 'Today'
        }
    
    useEffect(()=> {
        if(!selectedCity || selectedDay === 'Select Day') return
        const mappedDay = dayMap[selectedDay] || selectedDay
        const hourlyData = getHourlyForecastByDay(selectedCity.id, mappedDay)
        setFilteredHourly(hourlyData)
    }, [selectedCity, selectedDay])
    
    const hourlyWithIcons = filteredHourly.map(hour => ({
        ...hour,
        icon: iconMap[hour.icon] || sunny
    }))

    
  return (
    <div className="bg-[#272540] rounded-[20px] h-full">
      <div className="flex flex-col px-6 py-4">
        <div className="flex justify-between">
          <h1 className="font-semibold text-xl self-center">Hourly Forecast</h1>
          <DayDropdown selectedDay={selectedDay} setSelectedDay={setSelectedDay} />
        </div>

        {selectedDay === 'Select Day' ? (
          <p className="text-gray-400 mt-4">Please select</p>
        ) : hourlyWithIcons.length === 0 ? (
          <p className="text-gray-400 mt-4">No data.</p>
        ) : (
          hourlyWithIcons.map((hour) => (
            <div key={hour.id} className="flex justify-between bg-[#30304A] rounded-[8px] px-3 mt-4">
              <div className="flex items-center justify-center">
                <Image src={hour.icon} width={60} height={60} alt="Weather Icon" />
                <h1 className="text-white font-medium text-[20px] text-center ml-3">
                  {hour.hour}
                </h1>
              </div>
              <h1 className="text-white font-medium text-[16px] self-center">
                {hour.temperature}°C
              </h1>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default HourlyForecast