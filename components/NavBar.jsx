'use client'
import React from 'react'
import Image from 'next/image'
import logoImage from '@/public/assets/images/logo.svg'
import UnitsDropdown from '@/components/NavBarUnitsDropdown'
import { useWeather } from '@/context/SearchContext'

function NavBar() {
  const { units, handleUnitChange } = useWeather()
  return (
    <div className='flex flex-row text-white justify-between'>
        <div className='flex flex-row'>
            <div className='mr-[10px]'>
                <Image
                    src={logoImage}
                    width={200}
                    height={200}
                    alt="Weather Logo"
                />
            </div>
        </div>
        <UnitsDropdown onUnitChange={handleUnitChange} currentUnits={units}/>
    </div>
  )
}

export default NavBar