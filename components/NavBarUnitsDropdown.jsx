import { Menu, MenuButton, MenuItem, MenuItems, MenuSeparator, MenuHeading, MenuSection } from '@headlessui/react'
import Image from 'next/image'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import unitsImage from '@/public/assets/images/icon-units.svg'

const unitSections = [
  {
    heading: 'Temperature',
    type: 'temperature',
    options: ['Celsius (°C)', 'Fahrenheit (°F)']
  },
  {
    heading: 'Wind Speed',
    type: 'windSpeed',
    options: ['km/h', 'mph']
  },
  {
    heading: 'Precipitation',
    type: 'precipitation',
    options: ['Millimeters (mm)', 'Inches (in)']
  }
]

export default function UnitsDropdown({onUnitChange, currentUnits}) {
  
  const handleUnitSelect = (unitType, option) => {
    onUnitChange(unitType, option)
    
  }
  return (
    <Menu as="div" className="relative inline-block">
      <MenuButton className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-[#272540] px-4 py-[12.5px] text-sm font-semibold text-white  ">
        <Image
                    src={unitsImage}
                    width={16}
                    height={16}
                    alt="Units Logo"
                />
        Options
        <ChevronDownIcon aria-hidden="true" className="-mr-1 size-5 text-white" />
      </MenuButton>

      <MenuItems
        transition
        className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-[#272540] shadow-lg outline-1 outline-black/5 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
      >
        {unitSections.map((section, index) => (
          <div key={section.heading}>
            <MenuSection className="py-1">
              <MenuHeading className="px-4 py-2 text-[14px] font-medium text-gray-400 ">{section.heading}</MenuHeading>
              {section.options.map((option) => (
                <MenuItem key={option} className="mx-2">
                  <button
                    onClick={() => handleUnitSelect(section.type, option)}
                    className="block px-2 py-2 text-sm text-white data-focus:bg-[#30304A] data-focus:outline-hidden data-focus:rounded-md"
                  >
                  <span className='flex items-center'>
                    {currentUnits?.[section.type] === option && (
                      <span className='mr-2'>✓</span>
                    )}
                      {option}
                  </span>
                  </button>
                </MenuItem>
              ))}
            </MenuSection>
            {index < unitSections.length - 1 && (
              <MenuSeparator className="mx-2 my-1 h-px bg-[#3B3B5E]" />
            )}
          </div>
        ))}
      </MenuItems>
    </Menu>
  )
}
