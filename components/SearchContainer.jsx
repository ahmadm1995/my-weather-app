'use client'
import React, {use, useContext, useState} from 'react'
import Image from 'next/image'
import searchIcon from '@/public/assets/images/icon-search.svg'
import { mockCities, searchCities } from '@/data/mockCitiesData'
import { SearchContext } from '@/context/SearchContext'

function SearchContainer() {
    const [searchInput, setSearchInput] = useState("") //string 
    const [filteredCities, setFilteredCities] = useState([])
    const [show, setShow] = useState(false) //set to false
    const {handleSearch} =useContext(SearchContext)

    const handleChange = (e)=>{
        setSearchInput(e.target.value)
        setFilteredCities(searchCities(e.target.value))
    }

    const handleFocus = ()=>{
        setShow(true)
    }

     const handleBlur = ()=>{
        setShow(false)
    }

    const handleCitySelect = (city) => {
        setSearchInput(city.city)
        setShow(false)

    }

    const handleOnSearchClick = () => {
     
        handleSearch(searchInput)
    }


  return (
    <div>
        <h1 className='text-white font-bricolage text-center font-bold text-[52px]'>How’s the sky looking today?</h1>
                <div className='flex flex-row gap-x-4 justify-center mt-16'>
                    <div className='flex flex-row items-center bg-[#272540] pl-6 pr-[283px] py-3 rounded-xl space-x-2.5 relative'>
                        <Image
                            src={searchIcon}
                            width={16}
                            height={16}
                            alt="Search Icon"
                            
                        />
                        <input
                            type="text"
                            placeholder="Search for a place..."
                            className='bg-transparent text-white outline-none border-none placeholder:text-white'
                            value = {searchInput}
                            onChange={handleChange}
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                        />
                        {show && filteredCities.length > 0 && (
                            <div className='absolute top-full left-0 w-full bg-[#272540] rounded-xl mt-2 max-h-60 overflow-y-auto z-50'>
                                {filteredCities.map((city) => (
                                    <div key={city.id} className='px-6 py-3 text-white hover:bg-[#3a3856] cursor-pointer' onMouseDown={()=> handleCitySelect(city)}>
                                        {city.city}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    <button className='flex flex-row bg-[#4658D9] text-white text-[20px] font-medium px-4 py-3 rounded-xl space-x-2.5 cursor-pointer' onClick={handleOnSearchClick}>
                        Search
                    </button>

                </div>
    </div>
  )
}

export default SearchContainer