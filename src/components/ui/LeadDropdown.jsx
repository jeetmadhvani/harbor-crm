import { ChevronDown } from 'lucide-react'
import React, { useState } from 'react'

const LeadDropdown = ({ leads, onChange, lead }) => {

  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState('choose lead name')
  

  const options = leads?.map(lead => ({
    label: lead.name,
    value: lead.id
  }))

  return (
    <div className='relative bg-white w-full px-4 py-1 border border-[#7D7D7D] rounded-xl flex items-center'>

      <button
        type="button"
        onClick={() => setOpen(prev => !prev)}
        className='flex justify-between items-center w-full'
      >
        <h3 className='font-[sans] text-xl'>{selected}</h3>
        <ChevronDown
          size={20}
          className={`transition-all duration-200 ${open ? "rotate-180" : "rotate-0"}`}
        />
      </button>

      {open && (
        <div className="absolute font-[sans] top-full max-h-64 no-scrollbar overflow-y-auto left-0 w-full border border-[#7D7D7D] bg-white shadow-lg mt-2 rounded-xl overflow-hidden z-50">
          {options.map(option => (
            <div
              key={option.value}
              onClick={() => {
                setSelected(option.label)
                onChange(option.value)  
                setOpen(false)
              }}
              className='px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer'
            >
              {option.label}
            </div>
          ))}
        </div>
      )}

    </div>
  )
}

export default LeadDropdown