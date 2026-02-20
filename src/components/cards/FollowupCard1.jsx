import React from 'react'
import { Check } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { formatTime } from '../../utils/date'
import { formatDate } from '../../utils/dateFormat'

const FollowupCard1 = ({ task, lead, completeTask }) => {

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
        <div onClick={() => navigate(`/leads/${lead.id}`)} className={`${bgUrgencyColor} h-26 w-full rounded-2xl shadow-xl/4 border ${bgBorderColor} px-5 py-3 flex flex-col gap-3  cursor-pointer transition-all duration-200 hover:shadow-xl/6 ease-out hover:-translate-y-0.5 active:translate-y-0`}>
            <div className='flex justify-between w-full items-center'>
                <div className='flex gap-2 justify-center items-center w-fit'>
                    <div className={`h-4 w-4 rounded-full ${urgencyColor} border border-[#7D7D7D] flex justify-center items-center`}></div>
                    <div>
                        <h3 className='font-[sans] text-xl font-medium'>{lead.name}</h3>
                        <p className='font-[sans] text-sm text-[#7D7D7D]'>{task.task}</p>
                    </div>
                </div>
                <div className='flex gap-4 justify-center items-center'>
                    <div className='flex justify-center flex-col items-center'>
                    <p className='text-xs text-[#7D7D7D]'>{updatedDueDate}</p>
                    <p className='text-xs text-[#7D7D7D]'>{updatedDueTime}</p>
                </div>
                    {!task.completed && <div onClick={(e) => {
                        e.stopPropagation()
                        completeTask(task.id)
                    }} className=' group-[button] hover:text-white border border-[#7D7D7D] hover:bg-green-600 hover:border-none transition-all ease duration-200 rounded-full p-1'>
                        <Check size={12} />
                    </div>}
                </div>
            </div>
            <div className='flex w-full h-fit items-center gap-3'>
                <div className='bg-white w-fit px-4 h-fit border border-[#7D7D7D] rounded-full'>
                    <h3 className='font-[sans] text-sm'>{lead.status}</h3>
                </div>

            </div>
        </div>
    )
}

export default FollowupCard1
