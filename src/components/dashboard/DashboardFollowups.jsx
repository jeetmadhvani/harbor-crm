import React from 'react'
import FollowupCard1 from '../cards/FollowupCard1'



const DashboardFollowups = ({leads, tasks, completeTask}) => {

    const getUrgency = (task) => {
        const today = new Date().toISOString()
    if (task.dueDate < today) return "high"
    if (task.dueDate === today) return "medium"
    return "low"
  }

    return (
        <div className='flex-1 min-h-0 flex flex-col gap-2 '>
            <h2 className='text-3xl font-medium font-[sans]'>Tasks</h2>
            <div className='flex-1 min-h-0 rounded-2xl overflow-hidden'>
                <div className='bg-[#FAFAFB] h-full flex flex-col gap-3 rounded-2xl shadow-xl/4 border border-[#E6E8EC] px-5 py-3 overflow-y-auto no-scrollbar'>
                    {tasks
                    .filter(t => t.status === "open")
                    .map(task => {
                        const lead = leads.find(l => l.id === task.leadId)
                        const urgency = getUrgency(task)
                        return <FollowupCard1 completeTask={completeTask} key={task.id} task={{...task, urgency}} lead={lead} />
                    })}
                </div>
            </div>

        </div >
    )
}

export default DashboardFollowups
