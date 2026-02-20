import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const DropdownUI1 = ({ lead, editLead }) => {

    const options = ["new", "contacted", "active", "won", "lost"]

    const [open, setOpen] = useState(false)
    const [selected, setSelected] = useState(`${lead.status}`)

    return (
        <div className='relative bg-white w-full px-4 border border-[#7D7D7D] rounded-full'>

            <button
                type="button"
                onClick={() => setOpen(prev => !prev)}
                className='flex justify-between items-center w-full '
            >
                <h3 className='font-[sans] text-base'>{selected}</h3>
                <ChevronDown
                    size={20}
                    className={open ? `transition-all duration-200 ease rotate-180` : `transition-all duration-200 ease rotate-0`} />
            </button>

            {open && (
                <div className="absolute font-[sans] top-full left-0 w-full border border-[#7D7D7D] bg-white shadow-lg mt-2 rounded-xl overflow-hidden">
                    {options.map(option => (
                        <div
                            key={option}
                            onClick={() => {
                                setSelected(option)
                                editLead(lead.id, {
                                    status: `${option}`
                                })
                                setOpen(false)
                            }}
                            className='px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer'>
                            {option}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default DropdownUI1