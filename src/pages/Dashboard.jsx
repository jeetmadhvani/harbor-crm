import React from 'react'

import Navbar from '../components/common/Navbar'
import DashboardHeader from '../components/dashboard/DashboardHeader'
import NewLeadModal from '../components/modals/NewLeadModal'
import DashboardNewLeads from '../components/dashboard/DashboardNewLeads'
import DashboardFollowups from '../components/dashboard/DashboardFollowups'
import DashboardOverview from '../components/dashboard/DashboardOverview'



const Dashboard = ({ openNewLeadModal, onNewLeadModalOpen, onNewLeadModalClose, setNewLeads, addLead, leads, statusOptions, tasks, completeTask }) => {
  return (
    <div className='flex-1 min-h-0 w-full flex flex-col gap-6'>
      <div className='flex flex-1 gap-6 min-h-0'>
        <Navbar />
        <div className='w-full min-h-0 flex flex-col gap-4 flex-1'>
          <DashboardHeader onClick={onNewLeadModalOpen} />
          <div className='bg-white min-h-0 w-full rounded-2xl p-6 flex flex-col gap-6 flex-1'>
            <DashboardNewLeads leads={leads}/>
            <div className='flex flex-1 min-h-0 w-full gap-6'>
              <DashboardOverview />
              <DashboardFollowups tasks={tasks} leads={leads} completeTask={completeTask}/>
            </div> 
          </div>
          <NewLeadModal statusOptions={statusOptions} addLead={addLead} setNewLeads={setNewLeads} openNewLeadModal={openNewLeadModal} onNewLeadModalClose={onNewLeadModalClose} />
        </div>
      </div>
    </div>
  )
}

export default Dashboard
