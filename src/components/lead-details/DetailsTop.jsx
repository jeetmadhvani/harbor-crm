import React from 'react'

import DropdownUI1 from '../ui/DropdownUI1'

const DetailsTop = ({ lead, editLead }) => {


    function getInitials(name) {
        return name
            .split(" ")
            .map(word => word[0])
            .slice(0, 2)
            .join("")
            .toUpperCase()
    }

    const avatarColors = [
        "#6366F1", // indigo
        "#8B5CF6", // violet
        "#EC4899", // pink
        "#F59E0B", // amber
        "#10B981", // emerald
        "#3B82F6", // blue
        "#EF4444", // red
        "#14B8A6", // teal
    ]

    function getAvatarColor(name) {
        let hash = 0

        for (let i = 0; i < name.length; i++) {
            hash = name.charCodeAt(i) + ((hash << 5) - hash)
        }

        const index = Math.abs(hash) % avatarColors.length
        return avatarColors[index]
    }

    return (
        <div>
            <div className='min-h-0 flex-1 py-12 w-full px-6 flex justify-between items-center'>
                <div className='flex gap-3 items-center'>
                    <div style={{ backgroundColor: getAvatarColor(lead.name) }} className={`h-40 w-40 rounded-full border border-[#7D7D7D] flex justify-center items-center`}>
                        <h1 className='w-full h-full font-[sans] flex items-center justify-center text-6xl text-white'>{getInitials(lead.name)}</h1>
                    </div>
                    <div>
                        <h3 className='font-[sans] text-6xl font-medium'>{lead.name}</h3>
                        <p className='font-[sans] text-xl text-[#7D7D7D]'>{lead.role} at {lead.company}</p>
                    </div>
                </div>
                <div className='flex items-end flex-col'>
                    <h3 className='font-[sans] text-2xl text-[#7D7D7D]'>${lead.dealValue}</h3>
                    <DropdownUI1 lead={lead} editLead={editLead} />
                </div>
            </div>
        </div>
    )
}

export default DetailsTop
