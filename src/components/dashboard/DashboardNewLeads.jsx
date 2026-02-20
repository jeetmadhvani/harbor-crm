import React from 'react'
import LeadCard1 from '../cards/LeadCard1'

const DashboardNewLeads = ({leads}) => {
    return (
        <div className='flex flex-col gap-2'>
            <h2 className='text-3xl font-medium font-[sans]'>New Leads</h2>
            <div className='flex-1 min-h-0 rounded-2xl border border-[#E6E8EC] shadow-xl/4 bg-[#FAFAFB] overflow-hidden'>
                <div className='h-full w-full px-5 py-3 shrink-0 flex gap-6 overflow-x-auto no-scrollbar'>
                    {leads.filter(lead => lead.status == "new").map((lead) => (
                        <div key={lead.id} className="min-w-[32%] shrink-0 snap-start z-40">
                            <LeadCard1 lead={lead} />
                        </div>
                    ))}
                </div>
            </div>

        </div>
    )
}

export default DashboardNewLeads
