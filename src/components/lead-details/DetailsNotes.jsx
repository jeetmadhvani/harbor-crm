import React from 'react'
import { Plus } from 'lucide-react'

const DetailsNotes = () => {
    return (
        <div className='bg-[#FAFAFB] w-full h-full rounded-2xl shadow-xl/4 border border-[#E6E8EC] px-5 py-3 flex gap-2 flex-col items-center'>
            <div className='w-full min-h-0 flex-1 flex flex-col gap-4 items-center'>
                <div className='bg-white h-12 w-full rounded-full border border-[#7D7D7D] flex items-center pl-4 p-2' >
                    <input className='w-full' placeholder='write a note..' type="text" name="" id="" />
                    <div className='h-8 w-8 bg-[#FFEE00] rounded-full flex justify-center items-center'>
                        <Plus />
                    </div>
                </div>
                <div className='flex flex-col gap-3 w-full min-h-0 flex-1 overflow-y-auto no-scrollbar'>
                    <div className='bg-[#FAFAFB] h-fit w-full rounded-2xl shadow-xl/4 border border-[#E6E8EC] px-5 py-3 flex flex-col gap-2'>
                        <div >Spoke with John on intro call. Interested in redesigning their marketing site and improving lead capture forms. Asked for a rough proposal by next week.</div>
                        <div className='justify-end flex text-xs text-[#7D7D7D]'>14th January, 2026</div>
                    </div>
                    <div className='bg-[#FAFAFB] h-fit w-full rounded-2xl shadow-xl/4 border border-[#E6E8EC] px-5 py-3 flex flex-col gap-2'>
                        <div >Sent follow-up email with portfolio and similar case studies. Waiting for feedback from their internal team.</div>
                        <div className='justify-end flex text-xs text-[#7D7D7D]'>14th January, 2026</div>
                    </div>
                    <div className='bg-[#FAFAFB] h-fit w-full rounded-2xl shadow-xl/4 border border-[#E6E8EC] px-5 py-3 flex flex-col gap-2'>
                        <div >Received initial requirements document. Main goals: faster page load, clearer pricing page, and better analytics tracking.</div>
                        <div className='justify-end flex text-xs text-[#7D7D7D]'>14th January, 2026</div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default DetailsNotes
