import { Check, Trash } from 'lucide-react'
import { formatTime, nowReadable } from '../../utils/date'
import { formatDate } from '../../utils/dateFormat'

const FollowupCard2 = ({ task, lead, completeTask, deleteTask }) => {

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
        <div className={`${bgUrgencyColor} group rounded-2xl shadow-xl/4 border ${bgBorderColor} px-5 py-3 z-10 cursor-pointer transition-all duration-200 hover:shadow-xl/6 ease-out hover:-translate-y-0.5 active:translate-y-0`}>
            <div className='grid grid-cols-[3fr_1fr_48px] items-center'>
                <div className='grid grid-cols-[24px_1fr] items-center gap-2'>
                    <div className={`h-4 w-4 rounded-full ${urgencyColor}`} />
                    <p className='font-[sans] text-base text-[#7D7D7D]'>{task.task}</p>
                </div>
                <div className='flex justify-center flex-col items-center'>
                    <p className='text-xs text-[#7D7D7D]'>{updatedDueDate}</p>
                    <p className='text-xs text-[#7D7D7D]'>{updatedDueTime}</p>
                </div>
                <div className='flex justify-end'>
                    {!task.completed && <div onClick={() => completeTask(task.id)} className=' group-[button] hover:text-white border border-[#7D7D7D] hover:bg-green-600 hover:border-none transition-all ease duration-200 rounded-full p-1'>
                        <Check size={20} />
                    </div>}
                    {task.completed && <div onClick={(e) => {
                        deleteTask(task.id)
                        e.stopPropagation()
                    }

                    }
                        className='opacity-0 text-[#7D7D7D] scale-50 group-hover:scale-100 group-hover:opacity-100 hover:scale-120 hover:text-black transition-all ease duration-200' >
                        <Trash size={20} />
                    </div>}
                </div>
            </div>
        </div >
    )
}

export default FollowupCard2
