import React, { useState } from 'react'
import FollowupCard2 from '../cards/FollowupCard2'
import AddButton from '../ui/AddButton'
import { ChevronDown } from 'lucide-react'

const DetailsFollowups = ({
  tasks = [],
  lead,
  onNewTaskModalOpen,
  completeTask,
  deleteTask,
}) => {

  const [open, setOpen] = useState(false)

  const today = new Date().toISOString().split("T")[0]

  const openTasks = tasks
    .filter(t => t.leadId === lead.id)
    .filter(t => t.status === "open")

  const completedTasks = tasks
    .filter(t => t.leadId === lead.id)
    .filter(t => t.status !== "open")

  const getUrgency = (task) => {
    if (task.dueDate < today) return "high"
    if (task.dueDate === today) return "medium"
    return "low"
  }

  return (
    <div className='
      bg-[#FAFAFB]
      w-full
      h-full
      min-h-0
      flex
      flex-col
      gap-6
      rounded-2xl
      shadow-xl/4
      border border-[#E6E8EC]
      px-5 py-3
    '>

      {/* HEADER */}
      <div
        onClick={onNewTaskModalOpen}
        className='w-full flex justify-between items-center shrink-0'
      >
        <h3 className='font-[heading] text-3xl font-medium'>Tasks</h3>
        <AddButton label='add' />
      </div>

      <div className='flex flex-col flex-1 min-h-0 gap-4'>

        <div className='flex flex-col flex-1 min-h-0 gap-2'>

          <div className='grid grid-cols-[3fr_1fr_48px] items-center px-5 text-sm text-[#7D7D7D] shrink-0'>
            <div className='grid grid-cols-[24px_1fr]'>
              <div />
              <h3>Task</h3>
            </div>
            <div className='flex justify-center'>
              <h3>Due Date</h3>
            </div>
            <div />
          </div>

          <div className='
            flex-1
            min-h-0
            px-5 py-3
            rounded-2xl
            border border-[#E6E8EC]
            shadow-xl/4
            bg-[#FAFAFB]
            overflow-y-auto
            no-scrollbar
          '>
            <div className='flex flex-col gap-3'>
              {openTasks.map(task => {

                const urgency = getUrgency(task)

                return (<FollowupCard2
                  key={task.id}
                  task={{...task, urgency}}
                  lead={lead}
                  completeTask={completeTask}
                  deleteTask={deleteTask}
                />)
              })}

              {openTasks.length === 0 && (
                <div className="text-sm text-[#7D7D7D] text-center py-6">
                  No active tasks
                </div>
              )}
            </div>
          </div>
        </div>

        <div className='flex flex-col shrink-0'>

          <div
            className='flex gap-2 items-center px-5 text-sm text-[#7D7D7D] cursor-pointer select-none'
            onClick={() => setOpen(prev => !prev)}
          >
            <ChevronDown
              size={18}
              className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            />
            <h3>Completed ({completedTasks.length})</h3>
          </div>

          <div className={`
            transition-all duration-300 ease
            overflow-hidden
            ${open ? "max-h-70 opacity-100 mt-2" : "max-h-0 opacity-0"}
          `}>

            <div className='
              px-5 py-3
              rounded-2xl
              border border-[#E6E8EC]
              shadow-xl/4
              bg-[#FAFAFB]
              max-h-75
              overflow-y-auto
              no-scrollbar
            '>
              <div className='flex flex-col gap-3'>
                {completedTasks.map(task => {

                const urgency = getUrgency(task)

                return (<FollowupCard2
                  key={task.id}
                  task={{...task, urgency}}
                  lead={lead}
                  completeTask={completeTask}
                  deleteTask={deleteTask}
                />)
              })}

                {completedTasks.length === 0 && (
                  <div className="text-sm text-[#7D7D7D] text-center py-6">
                    No completed tasks
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default DetailsFollowups