import React from 'react'
import Image from 'next/image'
import logoImage from '@/public/assets/images/logo.svg'
import unitsImage from '@/public/assets/images/icon-units.svg'
import dropdownImage from '@/public/assets/images/icon-dropdown.svg'
import UnitsDropdown from '@/components/NavBarUnitsDropdown'

function NavBar() {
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
        <UnitsDropdown/>
        {/* <div className='flex flex-row bg-[#272540] px-4 py-3 rounded-lg space-x-2.5'>
                <Image
                    src={unitsImage}
                    width={16}
                    height={16}
                    alt="Units Logo"
                />
                <h1 className='text-[16px] font-medium'>Units</h1>
                <Image
                    src={dropdownImage}
                    width={16}
                    height={16}
                    alt="Dropdown Logo"
                />
        </div> */}
    </div>
  )
}

export default NavBar