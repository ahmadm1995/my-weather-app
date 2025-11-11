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
import { formatTemperatureValue, getTemperatureUnit } from '@/utils/temperatureConverter'

function HourlyForecast() {
    const {selectedCity, weatherData, units} = useWeather()
    const [selectedDay, setSelectedDay] = useState('Select Day');
    const [filteredHourly, setFilteredHourly] = useState([])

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

    const getHourDisplay = (timeString) => {
        const date = new Date(timeString);
        const hours = date.getHours();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const displayHour = hours % 12 || 12;
        return `${displayHour}${ampm}`;
    };

    const getDayFromDateTime = (dateTimeString) => {
        return new Date(dateTimeString).toLocaleDateString('en-US', { weekday: 'long' });
    };

    useEffect(()=> {
        if(!weatherData || selectedDay === 'Select Day') return

        const hourly = weatherData.hourly;

        // Filter hourly data for the selected day
        const filteredData = [];
        for (let i = 0; i < hourly.time.length; i++) {
            const dayName = getDayFromDateTime(hourly.time[i]);
            if (dayName === selectedDay) {
                filteredData.push({
                    id: i,
                    time: hourly.time[i],
                    hour: getHourDisplay(hourly.time[i]),
                    temperature: hourly.temperature[i],
                    weathercode: hourly.weathercode[i],
                    icon: weatherCodeToIcon[hourly.weathercode[i]] || sunny
                });
            }
        }

        // If it's today (first day), start from current hour and get 8 hours
        const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
        if (selectedDay === today && filteredData.length > 0) {
            const currentTime = new Date();
            const startIndex = filteredData.findIndex(item =>
                new Date(item.time).getHours() >= currentTime.getHours()
            );
            if (startIndex !== -1) {
                setFilteredHourly(filteredData.slice(startIndex, startIndex + 8));
            } else {
                setFilteredHourly(filteredData.slice(0, 8));
            }
        } else {
            // For other days, just show first 8 hours available
            setFilteredHourly(filteredData.slice(0, 8));
        }
    }, [weatherData, selectedDay])

    if (!selectedCity || !weatherData) {
        return (
            <div className="bg-[#272540] rounded-[20px] h-full">
                <div className="flex flex-col px-6 py-4">
                    <h1 className="font-semibold text-xl">Hourly Forecast</h1>
                    <p className="text-gray-400 mt-4">Loading weather data...</p>
                </div>
            </div>
        )
    }

  return (
    <div className="bg-[#272540] rounded-[20px] h-full">
      <div className="flex flex-col px-6 py-4 ">
        <div className="flex justify-between">
          <h1 className="font-semibold text-xl self-center">Hourly Forecast</h1>
          <DayDropdown selectedDay={selectedDay} setSelectedDay={setSelectedDay} />
        </div>

        {selectedDay === 'Select Day' ? (
          <p className="text-gray-400 mt-4">Please select a day</p>
        ) : filteredHourly.length === 0 ? (
          <p className="text-gray-400 mt-4">No data available for this day.</p>
        ) : (
          <div className="max-h-[800px] overflow-y-auto">
            {filteredHourly.map((hour) => (
              <div key={hour.id} className="flex justify-between bg-[#30304A] rounded-[8px] px-3 py-2 mt-4">
                <div className="flex items-center justify-center">
                  <Image src={hour.icon} width={60} height={60} alt="Weather Icon" />
                  <h1 className="text-white font-medium text-[20px] text-center ml-3">
                    {hour.hour}
                  </h1>
                </div>
                <h1 className="text-white font-medium text-[16px] self-center">
                  {formatTemperatureValue(hour.temperature, units.temperature)}{getTemperatureUnit(units.temperature)}
                </h1>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default HourlyForecast