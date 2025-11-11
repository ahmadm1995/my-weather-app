import { Menu, MenuButton, MenuItem, MenuItems, MenuSeparator, MenuHeading, MenuSection } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import { useState } from 'react'

export default function DayDropdown({selectedDay, setSelectedDay}) {

  const getDynamicDays = () => {
    const weekDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const today = new Date()
    const todayIndex = today.getDay()

    const dynamicDays = []
    for (let i = 0; i < 7; i++) {
      const dayIndex = (todayIndex + i) % 7
      dynamicDays.push(weekDays[dayIndex])
    }
    return dynamicDays
  }

  const days = getDynamicDays()

  const handleDaySelect = (day) => {
    console.log(`Day selected is ${day}`)
    setSelectedDay(day)
    
  }

  return (
    <Menu as="div" className="relative inline-block">
      <MenuButton className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-[#3B3B5E] px-4 py-[12.5px] text-sm font-semibold text-white">
        {selectedDay}
        <ChevronDownIcon aria-hidden="true" className="-mr-1 size-5 text-white" />
      </MenuButton>

      <MenuItems
        transition
        className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-[#272540] shadow-lg outline-1 outline-black/5 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
      >
        <MenuSection className="py-1">
          {days.map((day) => (
            <MenuItem key={day} className="mx-2">
              <button
                onClick={() => handleDaySelect(day)}
                className="block w-full text-left px-2 py-2 text-sm text-white data-focus:bg-[#30304A] data-focus:outline-hidden data-focus:rounded-md"
              >
                {day}
              </button>
            </MenuItem>
          ))}
        </MenuSection>
      </MenuItems>
    </Menu>
  )
}
