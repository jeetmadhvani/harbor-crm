import { Check, Trash } from 'lucide-react'
import React from 'react'
import { formatDate, formatTaskDue } from '../../utils/dateFormat'
import { formatTime, nowReadable } from '../../utils/date'
import { useNavigate } from 'react-router-dom'

const FollowupCard3 = ({ task, lead, deleteTask, completeTask }) => {

    const navigate = useNavigate()

    const urgencyColor =
        task.urgency === "high" ? "bg-red-500" :
        task.urgency === "medium" ? "bg-amber-500" :
        "bg-emerald-500"

    const bgUrgencyColor =
        task.urgency === "high" ? "bg-red-500/15" :
        task.urgency === "medium" ? "" :
        ""

    const bgBorderColor =
        task.urgency === "high" ? "border-red-500/15" :
        task.urgency === "medium" ? "border-amber-500/15" :
        "border-emerald-500/25"

    const updatedDueTime = formatTime(task.dueTime)
    const updatedDueDate = formatDate(task.dueDate)

    return (
        <div onClick={() => navigate(`/leads/${lead.id}`)} className={`group ${bgUrgencyColor}  rounded-2xl shadow-xl/4 border-2 ${bgBorderColor} px-5 py-3  cursor-pointer transition-all duration-200 hover:shadow-xl/6 ease-out hover:-translate-y-0.5 active:translate-y-0`}>
            <div className='grid grid-cols-[24px_1.2fr_2fr_1fr_1fr_48px] items-center font-[sans]'>

                <div className={`h-4 w-4 rounded-full ${urgencyColor} border border-[#7D7D7D] shadow`} >

                </div>

                <h3 className='text-base font-medium text-center'>
                    {lead.name}
                </h3>

                <p className='text-base text-[#7D7D7D] text-center'>
                    {task.task}
                </p>

                <div className='flex justify-center flex-col items-center'>
                    <p className='text-xs text-[#7D7D7D]'>{updatedDueDate}</p>
                    <p className='text-xs text-[#7D7D7D]'>{updatedDueTime}</p>
                </div>

                <div className='flex justify-center '>
                    <div className='bg-white h-fit rounded-full border border-[#7D7D7D] flex items-center px-4'>
                        <h3 className='text-sm'>{lead.status}</h3>
                    </div>
                </div>

                <div className='flex gap-2 items-center justify-center'>

                    <Trash onClick={(e) => {
                        e.stopPropagation()
                        deleteTask(task.id)
                    }}
                        className='opacity-0 text-[#7D7D7D] scale-50 group-hover:scale-100 group-hover:opacity-100 hover:scale-120 hover:text-black transition-all ease duration-200' />
                    {!task.completed && <div onClick={(e) => {
                        e.stopPropagation()
                        completeTask(task.id)
                    }} className=' group-[button] hover:text-white border border-[#7D7D7D] hover:bg-green-600 hover:border-none transition-all ease duration-200 rounded-full p-1'>
                        <Check size={12} />
                    </div>}
                </div>

            </div>
        </div >
    )
}

export default FollowupCard3
