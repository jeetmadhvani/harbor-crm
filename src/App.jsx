import Dashboard from './pages/Dashboard'
import LeadDetails from './pages/LeadDetails'
import Leads from './pages/Leads'
import { Routes, Route, Link } from 'react-router-dom'
import TopBar from '../src/components/common/TopBar'
import { useState } from 'react'
import Deals from './pages/Deals'
import Tasks from './pages/Tasks'
import { leads } from './data/leads'
import { generateID } from './utils/generateID'
import { createTimestamps, updateTimestamp } from './utils/date'
import { tasks } from './data/tasks'


const App = () => {

  const [openNewLeadModal, setOpenNewLeadModal] = useState(false)
  const [openNewTaskModal, setOpenNewTaskModal] = useState(false)

  const [newLeads, setNewLeads] = useState(leads)
  const [newTasks, setNewTasks] = useState(tasks)

  const [status, setStatus] = useState('new')

  const addLead = (leadData) => {
    const newLead = {
      id: generateID("lead"),
      ...leadData,
      dealValue: Number(leadData.dealValue),
      ...createTimestamps(),
    }



    setNewLeads(prev => {
      const updated = [...prev, newLead]
      return updated
    })
  }

  const editLead = (leadId, updates) => {
    setNewLeads(prev =>
      prev.map(lead =>
        lead.id === leadId
          ? { ...lead, ...updates, ...updateTimestamp() }
          : lead)
    )
  }

  const deleteLead = (leadId) => {
    setNewLeads(prev => prev.filter(l => l.id !== leadId))

    setNewTasks(prev =>
      prev.filter(t => t.leadId !== leadId)
    )
  }

  const addTask = (taskData) => {
    const newTask = {
      id: generateID("task"),
      ...taskData,
      ...createTimestamps(),
    }
    console.log(newTask);

    setNewTasks(prev => {
      const updated = [...prev, newTask]

      console.log(updated)
      return updated

    })
  }

  const editTask = (taskId, updates) => {
    setNewTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, ...updates, ...updateTimestamp() }
          : task)
    )
  }

  const deleteTask = (taskId) => {
    setNewTasks(prev => prev.filter(t => t.id !== taskId))
  }

  const completeTask = (taskId) => {
    setNewTasks(prev => {
      const updated = prev.map(task =>
        task.id === taskId
          ? { ...task, status: "completed", completed: true }
          : task
      )


      return updated
    })

  }

  return (
    <div className='h-screen overflow-hidden flex flex-col bg-[#F5F6F8]'>

      <div className='flex-1 min-h-0 p-6 flex flex-col gap-6'>
        <TopBar />
        <Routes>
          <Route path='/'
            element={<Dashboard
              leads={newLeads}
              tasks={newTasks}
              addLead={addLead}
              editLead={editLead}
              completeTask={completeTask}
              openNewLeadModal={openNewLeadModal}
              onNewLeadModalOpen={() => setOpenNewLeadModal(true)}
              onNewLeadModalClose={() => setOpenNewLeadModal(false)}
            />}
          />
          <Route path='/leads'
            element={<Leads
              leads={newLeads}
              addLead={addLead}
              editLead={editLead}
              deleteLead={deleteLead}
              openNewLeadModal={openNewLeadModal}
              onNewLeadModalOpen={() => setOpenNewLeadModal(true)}
              onNewLeadModalClose={() => setOpenNewLeadModal(false)} />}

          />
          <Route path='/deals'
            element={<Deals
              leads={newLeads}
              addLead={addLead}
              editLead={editLead}
              openNewLeadModal={openNewLeadModal}
              onNewLeadModalOpen={() => setOpenNewLeadModal(true)}
              onNewLeadModalClose={() => setOpenNewLeadModal(false)}
            />} />
          <Route path='/tasks'
            element={<Tasks
              leads={newLeads}
              tasks={newTasks}
              addTask={addTask}
              deleteTask={deleteTask}
              completeTask={completeTask}
              openNewTaskModal={openNewTaskModal}
              onNewTaskModalOpen={() => setOpenNewTaskModal(true)}
              onNewTaskModalClose={() => setOpenNewTaskModal(false)} />} />
          <Route path='/leads/:leadId'
            element={<LeadDetails
              leads={newLeads}
              tasks={newTasks}
              editLead={editLead}
              addTask={addTask}
              completeTask={completeTask}
              openNewTaskModal={openNewTaskModal}
              onNewTaskModalOpen={() => setOpenNewTaskModal(true)}
              onNewTaskModalClose={() => setOpenNewTaskModal(false)}
              deleteTask={deleteTask}
            />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
