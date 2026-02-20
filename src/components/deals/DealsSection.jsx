import React from 'react'
import LeadCard3 from '../cards/LeadCard3'
import { leads } from '../../data/leads'
import { formatPrice } from '../../utils/numbers'

const DealsSection = ({label, leads}) => {


    const count = leads.length

    const totalValue = leads.reduce(
        (sum, lead) => sum + lead.dealValue,
        0
    )

    return (
        <div className='flex flex-col h-full min-h-0 w-full '>
            <div className='flex w-full justify-between items-end px-5 pb-3'>
                <h3 className='font-[heading] text-2xl'>{label}</h3>
                <h3 className='font-[sans] text-sm'>
                    {count} deals | ${formatPrice(totalValue)}
                </h3>
            </div>

            <div className='bg-[#FAFAFB] flex-1 min-h-0 w-full rounded-2xl shadow-xl/4 border border-[#E6E8EC] px-5 py-3 overflow-y-auto flex flex-col gap-3 scroll-smooth no-scrollbar'>
                {leads.map((lead) => (
                    <LeadCard3 id={lead.id} lead={lead} />
                ))}
            </div>
        </div>
    )
}

export default DealsSection
