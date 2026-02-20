import React from 'react'
import Navbar from '../components/common/Navbar'
import DealsHeader from '../components/deals/DealsHeader'
import NewLeadModal from '../components/modals/NewLeadModal'
import DealsSection from '../components/deals/DealsSection'
import { DEAL_STATUSES } from '../data/leads'


const Deals = ({ openNewLeadModal, onNewLeadModalOpen, onNewLeadModalClose, addLead, leads }) => {

    function getLeadsByStatus(leads, status) {
  return leads.filter(lead => lead.status === status)
}

    return (
        <div className='min-h-0 flex-1 w-full flex flex-col gap-6'>
            <div className='flex gap-6 h-full'>
                <Navbar />
                <div className='h-full min-h-0 w-full flex flex-col gap-4 flex-1'>
                    <DealsHeader onNewLeadModalOpen={onNewLeadModalOpen} />
                    <div className='bg-white h-full w-full rounded-2xl p-6 flex gap-6 min-h-0'>
                        {DEAL_STATUSES.map(status => (
                            <DealsSection
                                key={status}
                                label={status}
                                leads={getLeadsByStatus(leads, status)}
                            />
                        ))}
                    </div>
                    <NewLeadModal addLead={addLead} openNewLeadModal={openNewLeadModal} onNewLeadModalClose={onNewLeadModalClose} />

                </div>
            </div>
        </div>
    )
}

export default Deals
