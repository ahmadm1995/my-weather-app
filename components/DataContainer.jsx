import React from 'react'
import LargeTodayComponent from './LargeTodayComponent'
import WeatherDetails from './WeatherDetails'
import DailyForecastDetails from './DailyForecastDetails'
import HourlyForecast from './HourlyForecast'

function DataContainer() {
  return (
    <div className='flex flex-row text-white gap-x-8 mt-12 w-full'>
        <div className='flex flex-col justify-between'>
          <div>
            <LargeTodayComponent />
            <WeatherDetails />
          </div>
          <DailyForecastDetails />
        </div>
        <div className='grow'>
            <HourlyForecast />
        </div>
    </div>
  )
}

export default DataContainer