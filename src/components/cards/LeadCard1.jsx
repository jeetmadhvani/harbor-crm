import { ArrowRight, ArrowUpRight } from 'lucide-react'
import React from 'react'
import { useNavigate } from "react-router-dom"

const LeadCard1 = ({ lead }) => {

    const navigate = useNavigate()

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
        <div onClick={() => navigate(`/leads/${lead.id}`)} className='z-20 bg-[#FAFAFB] h-fit w-full rounded-2xl shadow-xl/4 border border-[#E6E8EC] px-5 py-3 flex flex-col gap-3 cursor-pointer transition-all duration-200 hover:shadow-xl/6 ease-out hover:-translate-y-0.5 group active:translate-y-0'>
            <div className='flex justify-between w-full items-center'>
                <div className='flex gap-2 justify-center items-center w-fit'>
                    <div style={{ backgroundColor: getAvatarColor(lead.name) }} className={`h-12 w-12 rounded-full border border-[#7D7D7D] flex justify-center items-center`}>
                        <h1 className='font-[sans] text-lg text-white'>{getInitials(lead.name)}</h1>
                    </div>
                    <div>
                        <h3 className='font-[sans] text-xl font-medium'>{lead.name}</h3>
                        <p className='font-[sans] text-sm text-[#7D7D7D]'>{lead.role} at {lead.company}</p>
                    </div>
                </div>
                <div>
                    <h3 className='font-[sans] text-lg text-[#7D7D7D]'>${lead.dealValue}</h3>
                </div>
            </div>
            <div className='flex w-full h-fit items-center justify-between '>
                <div className='bg-white w-fit px-4 h-fit border border-[#7D7D7D] rounded-full'>
                    <h3 className='font-[sans] text-sm'>{lead.status}</h3>
                </div>
                <ArrowRight className='group-hover:translate-x-3 transition-all duration-300 ease-out' size={24} />
            </div>
        </div>
    )
}

export default LeadCard1
