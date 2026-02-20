import React from 'react'
import Navbar from '../components/common/Navbar'
import DetailsHeader from '../components/lead-details/DetailsHeader'
import DetailsTop from '../components/lead-details/DetailsTop'
import NewTaskModal from '../components/modals/NewTaskModal'
import { useParams } from "react-router-dom"
import DetailsInfo from '../components/lead-details/DetailsInfo'
import DetailsFollowups from '../components/lead-details/DetailsFollowups'
import DetailsNotes from '../components/lead-details/DetailsNotes'

const LeadDetails = ({ onOpen, tasks, leads, editLead, addTask, openNewTaskModal, onNewTaskModalOpen, onNewTaskModalClose, completeTask, deleteTask }) => {

  const { leadId } = useParams()

  const lead = leads.find(l => String(l.id) === String(leadId))

  if (!lead) return <div>Lead not found</div>



  return (
    <div className='min-h-0 flex-1 w-full flex flex-col gap-6'>
      <div className='flex gap-6 h-full'>
        <Navbar />
        <div className='w-full flex flex-col gap-4 flex-1'>
          <DetailsHeader />
          <div className='bg-white min-h-0 flex-1 w-full rounded-2xl p-6 flex flex-col gap-6 '>
            <DetailsTop lead={lead} editLead={editLead} />
            {/* <DetailsBottom onOpen={onOpen} lead={lead} leadId={leadId} /> */}
            <div className='flex flex-1 min-h-0 w-full gap-6'>
              <DetailsInfo onOpen={onOpen} lead={lead} leadId={leadId} />
              <DetailsFollowups deleteTask={deleteTask} onNewTaskModalOpen={onNewTaskModalOpen} onOpen={onOpen} lead={lead} tasks={tasks} leadId={leadId} completeTask={completeTask} />
              <DetailsNotes onOpen={onOpen} lead={lead} leadId={leadId} />
            </div>
          </div>
          <NewTaskModal
            tasks={tasks}
            addTask={addTask}
            onNewTaskModalClose={onNewTaskModalClose}
            openNewTaskModal={openNewTaskModal}
            leads={leads}/>
        </div>
      </div>
    </div>
  )
}

export default LeadDetails
