import { Plus } from 'lucide-react'
import React from 'react'
import AddButton from '../ui/AddButton'

const TasksHeader = ({ onClick }) => {
    return (
        <div className='flex justify-between items-center px-4'>
            <h1 className='font-[heading] font-semibold text-5xl'>tasks</h1>
            {/* <div className='flex gap-1'>
                <div onClick={onOpen} className='bg-white h-10 rounded-full border border-[#7D7D7D] flex items-center gap-3 pl-1 p-2 cursor-pointer transition-all duration-200 hover:shadow-lg/5 ease-out hover:-translate-y-0.5 hover:scale-102 active:scale-98 active:translate-y-0 active:shadow-sm'>
                    <div className='h-8 w-8 bg-[#FFEE00] rounded-full flex justify-center items-center'>
                        <Plus />
                    </div>
                    <h3 className='font-[sans] text-xl'>add task</h3>
                </div>
            </div> */}
            <AddButton onClick={onClick} label='add task' />
        </div>
    )
}

export default TasksHeader
