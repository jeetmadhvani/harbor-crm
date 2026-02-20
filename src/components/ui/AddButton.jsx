import { Plus } from 'lucide-react'
import React from 'react'

const AddButton = ({ label, onClick }) => {
    return (
        <div onClick={onClick} className='cursor-pointer bg-white h-10 rounded-full border border-[#7D7D7D] flex items-center gap-3 pl-1 p-2 transition-all duration-200 hover:shadow-lg/5 ease-out hover:-translate-y-0.5 hover:scale-102 active:scale-98 active:translate-y-0 active:shadow-sm'>
            <div className='h-8 w-8 bg-[#FFEE00] rounded-full flex justify-center items-center'>
                <Plus />
            </div>
            <h3 className='font-[sans] text-xl'>{label}</h3>
        </div>
    )
}

export default AddButton
