import React from 'react'
import { ArrowRight, Trash } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { nowReadable } from '../../utils/date.js'

const LeadCard2 = ({ lead, deleteLead }) => {

  const navigate = useNavigate()

  return (
    <div onClick={() => navigate(`/leads/${lead.id}`)} className='group flex flex-col gap-4 w-full '>
      <div className='bg-[#FAFAFB] h-20 w-full rounded-2xl shadow-xl/4 border border-[#E6E8EC] px-5 py-3 grid grid-cols-[2fr_1fr_1fr_1fr_1fr_40px] justify-center items-center cursor-pointer transition-all duration-200 hover:shadow-xl/6 ease-out hover:-translate-y-0.5 active:translate-y-0 z-10 group'>

        <div className='flex flex-col justify-center'>
          <h3 className='font-[sans] text-xl font-medium'>{lead.name}</h3>
          <p className='font-[sans] text-sm text-[#7D7D7D]'>{lead.role} at {lead.company}</p>
        </div>

        <div className='flex justify-center'>
          <div className='bg-white h-fit rounded-full border border-[#7D7D7D] flex items-center px-4'>
            <h3 className='text-sm'>{lead.status}</h3>
          </div>
        </div>

        <div className='flex justify-center text-lg text-[#7D7D7D]'>${lead.dealValue}</div>

        <div className='flex justify-center'>
          <div className='bg-white h-fit rounded-full border border-[#7D7D7D] flex items-center px-4'>
            <h3 className='text-sm'>{lead.source}</h3>
          </div>
        </div>

        <div className='flex justify-center text-xs text-[#7D7D7D]'>{nowReadable(lead.updatedAt)}</div>

        <div className='flex gap-2'>
          <Trash onClick={(e) => {
            deleteLead(lead.id)
            e.stopPropagation()
          }}
            className='opacity-0 text-[#7D7D7D] scale-50 group-hover:scale-100 group-hover:opacity-100 hover:scale-120 hover:text-black transition-all ease duration-200' />
          <ArrowRight  />
        </div>
      </div>
    </div>
  )
}

export default LeadCard2
