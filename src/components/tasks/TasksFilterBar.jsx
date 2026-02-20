import { Search } from 'lucide-react'
import React from 'react'
import DropdownUI2 from '../ui/DropdownUI2'
import { TASKSTATUS_OPTIONS, URGENCY_OPTIONS } from '../../constants/dropdowns'

const TasksFilterBar = ({ filters, setFilters }) => {

  const setTime = (value) => {
    setFilters(prev => ({ ...prev, time: value }))
  }


  return (
    <div className='w-full h-fit flex gap-2 items-center'>

      {/* SEARCH */}
      <div className='bg-white h-10 w-full rounded-full border gap-2 border-[#7D7D7D] flex items-center p-2'>
        <Search size={20} />
        <input
          className='w-full outline-none'
          placeholder='search by name or company...'
        />
      </div>

      {/* ALL */}
      <div
        onClick={() =>setTime("all")}
        className={`
          h-10 rounded-full border border-[#7D7D7D]
          flex items-center px-5 py-3 cursor-pointer
          transition-all duration-200
          ${filters.time === "all"
            ? "bg-black text-white"
            : "bg-white text-black"}
        `}
      >
        <h3>all</h3>
      </div>

      {/* TODAY */}
      <div
        onClick={() => {setTime("today")}}
        className={`
          h-10 rounded-full border border-[#7D7D7D]
          flex items-center px-5 py-3 cursor-pointer
          transition-all duration-200
          ${filters.time === "today"
            ? "bg-black text-white"
            : "bg-white text-black"}
        `}
      >
        <h3>today</h3>
      </div>

      {/* UPCOMING */}
      <div
        onClick={() => setTime("upcoming")}
        className={`
          h-10 rounded-full border border-[#7D7D7D]
          flex items-center px-5 py-3 cursor-pointer
          transition-all duration-200
          ${filters.time === "upcoming"
            ? "bg-black text-white"
            : "bg-white text-black"}
        `}
      >
        <h3>upcoming</h3>
      </div>

      {/* OVERDUE */}
      <div
        onClick={() => setTime("overdue")}
        className={`
          h-10 rounded-full border border-[#7D7D7D]
          flex items-center px-5 py-3 cursor-pointer
          transition-all duration-200
          ${filters.time === "overdue"
            ? "bg-black text-white"
            : "bg-white text-black"}
        `}
      >
        <h3>overdue</h3>
      </div>

      {/* URGENCY DROPDOWN */}
      <DropdownUI2
        value={filters.urgency}
        options={URGENCY_OPTIONS}
        onChange={(val) =>
          setFilters(prev => ({ ...prev, urgency: val }))
        }
      />

      {/* STATUS DROPDOWN */}
      <DropdownUI2
        value={filters.status}
        options={TASKSTATUS_OPTIONS}
        onChange={(val) =>
          setFilters(prev => ({ ...prev, status: val }))
        }
      />

    </div>
  )
}

export default TasksFilterBar