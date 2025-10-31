import React from 'react'
import NavBar from './NavBar'
import InfoContainer from './InfoContainer'


function MainContainer() {
    console.log('in main')
  return (
    <div className='min-h-screen'>
        <div className='flex flex-col'>
            {/* <NavBar /> */}
            <InfoContainer />
        </div>
    </div>
  )
}

export default MainContainer