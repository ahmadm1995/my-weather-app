import React from 'react'
import Image from 'next/image'
import SearchContainer from './SearchContainer'
import DataContainer from './DataContainer'


function InfoContainer() {
  return (
    <div className='flex flex-col mt-16'>
        <SearchContainer />
        <DataContainer />
    </div>
  )
}

export default InfoContainer