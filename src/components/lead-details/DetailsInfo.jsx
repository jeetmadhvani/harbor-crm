import React from 'react'
import { ChevronDown, Pencil } from 'lucide-react'

const DetailsInfo = ({lead}) => {
    return (
        <div className='bg-[#FAFAFB] h-full w-full rounded-2xl shadow-xl/4 border border-[#E6E8EC] p-3 flex flex-col gap-6 items-center'>
            <div className='w-full flex justify-between items-center'>
                <h3 className='font-[heading] text-3xl font-medium'>Info</h3>
                <Pencil />
            </div>
            <div className='w-full px-5 flex flex-col gap-2 items-center'>
                <div className='flex flex-col w-full'>
                    <h3 className='text-lg text-[#7D7D7D]'>email</h3>
                    <h1 className='text-xl'>{lead.email}</h1>
                </div>
                <div className='flex flex-col w-full'>
                    <h3 className='text-lg text-[#7D7D7D]'>phone</h3>
                    <div className='flex gap-2 items-center'>
                        {/* <div className='bg-white w-fit px-2 h-fit border border-[#7D7D7D] rounded-full flex  items-center'>
                            <h3 className='font-[sans] text-sm'>+91</h3>
                            <ChevronDown size={20} />
                        </div> */}
                        <h1 className='text-xl'>{lead.phone}</h1>
                    </div>
                </div>
                <div className='flex flex-col w-full'>
                    <h3 className='text-lg text-[#7D7D7D]'>source</h3>
                    <h1 className='font-[sans] text-xl'>{lead.source}</h1>
                </div>
                <div className='flex flex-col w-full'>
                    <h3 className='text-lg text-[#7D7D7D]'>company</h3>
                    <h1 className='text-xl'>{lead.company}</h1>
                </div>
            </div>
        </div>
    )
}

export default DetailsInfo
