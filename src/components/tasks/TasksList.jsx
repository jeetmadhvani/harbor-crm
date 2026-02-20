import TasksFilterBar from './TasksFilterBar'
import FollowupCard3 from '../cards/FollowupCard3'
import { useState } from 'react'
import React from 'react'

const TasksList = ({ leads, tasks, deleteTask, completeTask }) => {

  const [filters, setFilters] = useState({
    status: "active",
    time: "all",
    urgency: "all"
  })

  const today = new Date().toISOString().split("T")[0]

  // ⭐ Dynamic Urgency (based on date)
  const getUrgency = (task) => {
    if (task.dueDate < today) return "high"
    if (task.dueDate === today) return "medium"
    return "low"
  }

  // ⭐ REAL FILTER ENGINE
  const visibleTasks = tasks.filter(task => {

    const urgency = getUrgency(task)

    // STATUS FILTER
    if (filters.status !== "all") {
      if (filters.status === "active" && task.completed) return false
      if (filters.status === "completed" && !task.completed) return false
    }

    // TIME FILTER
    if (filters.time === "today" && task.dueDate !== today) return false
    if (filters.time === "overdue" && task.dueDate >= today) return false
    if (filters.time === "upcoming" && task.dueDate <= today) return false

    // URGENCY FILTER
    if (filters.urgency !== "all" && urgency !== filters.urgency) return false

    return true
  })

  return (
    <div className='min-h-0 p-6 flex-1 flex flex-col gap-4'>

      <TasksFilterBar
        filters={filters}
        setFilters={setFilters}
      />

      <div className='flex flex-col w-full min-h-0 flex-1'>

        <div className='w-full grid grid-cols-[24px_1.2fr_2fr_1fr_1fr_48px] items-center px-5 text-sm text-[#7D7D7D]'>
          <h3></h3>
          <h3 className='text-center'>Lead</h3>
          <h3 className='text-center'>Task</h3>
          <h3 className='text-center'>Due Date</h3>
          <h3 className='text-center'>Status</h3>
          <h3></h3>
        </div>

        <div className="flex-1 min-h-0 rounded-2xl border border-[#E6E8EC] shadow-xl/4 bg-[#FAFAFB] overflow-hidden">

          <div className="h-full overflow-y-auto no-scrollbar scroll-smooth px-5 py-3 flex flex-col gap-3">

            {visibleTasks.map((task) => {

              const lead = leads.find(f => f.id === task.leadId)
              const urgency = getUrgency(task)

              return (
                <FollowupCard3
                  key={task.id}
                  task={{ ...task, urgency }}
                  lead={lead}
                  deleteTask={deleteTask}
                  completeTask={completeTask}
                />
              )
            })}

          </div>

        </div>

      </div>
    </div>
  )
}

export default TasksList