import React, { useState } from 'react'
import LeadsFilterBar from './LeadsFilterBar'
import LeadCard2 from '../cards/LeadCard2'

const LeadsList = ({ leads, deleteLead }) => {

    const [active, setActive] = useState("all")


    const allLeads = leads
    const newLeads = leads.filter(l => (l.status === "new"))
    const contactedLeads = leads.filter(l => (l.status === "contacted"))
    const activeLeads = leads.filter(l => (l.status === "active"))
    const wonLeads = leads.filter(l => (l.status === "won"))
    const lostLeads = leads.filter(l => (l.status === "lost"))

    const visibleLeads =
        active === "new" ? newLeads :
            active === "contacted" ? contactedLeads :
                active === "active" ? activeLeads :
                    active === "won" ? wonLeads :
                        active === "lost" ? lostLeads :
                            allLeads

    return (
        <div className='bg-white min-h-0 flex-1 w-full rounded-2xl p-6 flex flex-col gap-6 font-[sans]'>
            <LeadsFilterBar leads={leads} setActive={setActive} active={active} />
            <div className='flex flex-col flex-1 gap-4 min-h-0 overflow-hidden'>
                <div className='w-full grid grid-cols-[2fr_1fr_1fr_1fr_1fr_40px] justify-center items-center px-10 text-sm text-[#7D7D7D]'>
                    <h3>Lead</h3>
                    <h3 className='text-center'>Status</h3>
                    <h3 className='text-center'>Deal Value</h3>
                    <h3 className='text-center'>Source</h3>
                    <h3 className='text-center'>Last Activity</h3>
                    <h3></h3>
                </div>
                <div className="flex-1 min-h-0 rounded-2xl border border-[#E6E8EC] shadow-xl/4 bg-[#FAFAFB] overflow-hidden">
                    <div className='h-full flex flex-col gap-3 flex-1 p-5 py-3 min-h-0 overflow-y-auto no-scrollbar'>
                        {visibleLeads.map((lead) => (
                            <LeadCard2 deleteLead={deleteLead} key={lead.id} lead={lead} />
                        ))}
                    </div>
                </div>

            </div>
        </div>
    )
}

export default LeadsList
