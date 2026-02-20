import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const DropdownUI2 = ({ onChange, value, options }) => {

  const [open, setOpen] = useState(false)

  return (
    <div className='z-50 relative bg-white w-36 px-4 py-1 border border-[#7D7D7D] rounded-full flex items-center'>

      <button
        type="button"
        onClick={() => setOpen(prev => !prev)}
        className='flex justify-between items-center w-full'
      >
        <h3 className='text-sm'>{value}</h3>

        <ChevronDown
          size={18}
          className={`transition-all duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute top-full left-0 w-full border border-[#7D7D7D] bg-white shadow-lg mt-2 rounded-xl overflow-hidden z-50">

          {options.map(option => (
            <div
              key={option}
              onClick={() => {
                onChange(option)
                setOpen(false)
              }}
              className='px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer'
            >
              {option}
            </div>
          ))}

        </div>
      )}

    </div>
  )
}

export default DropdownUI2