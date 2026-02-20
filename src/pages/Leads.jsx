
import Navbar from '../components/common/Navbar'
import LeadsHeader from '../components/leads/LeadsHeader'

import LeadsList from '../components/leads/LeadsList'
import NewLeadModal from '../components/modals/NewLeadModal'

const Leads = ({ openNewLeadModal, onNewLeadModalOpen , onNewLeadModalClose, addLead, leads, deleteLead }) => {


  return (
    <div className='flex-1 w-full flex flex-col gap-6 min-h-0'>
      <div className='flex gap-6 flex-1 min-h-0'>
        <Navbar />
        <div className='w-full flex flex-col gap-4 flex-1 min-h-0'>
          <LeadsHeader onNewLeadModalOpen={onNewLeadModalOpen} leads={leads} />
          <LeadsList leads={leads} deleteLead={deleteLead} />
        </div>
      </div>
      <NewLeadModal addLead={addLead} openNewLeadModal={openNewLeadModal}
        onNewLeadModalClose={onNewLeadModalClose} />
    </div>
  )
}

export default Leads
