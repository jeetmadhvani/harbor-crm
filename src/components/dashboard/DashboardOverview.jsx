import React from 'react'
import DashboardFollowups from './DashboardFollowups'
import DashboardChart from './DashboardChart'

const DashboardOverview = () => {
  return (
    <div className='flex gap-6 flex-1 min-h-0 w-full'>
      <div className='h-full flex flex-col gap-2 w-full'>
        <h2 className='text-3xl font-medium font-[sans]'>Overview</h2>
        <div className='bg-[#FAFAFB] h-full rounded-2xl shadow-xl/4 border border-[#E6E8EC] px-5 py-10 flex  gap-2 items-center'>

          <div className='w-full h-full'>
            <DashboardChart />
          </div>
          <div className='flex flex-col justify-between items-center h-full w-[35%]'>
            <div className='w-full h-full flex flex-col justify-between items-center'>
              <div className='flex flex-col justify-center items-center'>
                <h3 className='font-[sans] text-sm font-medium'>New Leads</h3>
                <h1 className='font-[sans] text-5xl font-bold'>4</h1>
                <p className='font-[sans] text-[#7D7D7D] text-xs'>+2 vs last month</p>
              </div>
              <div className='flex flex-col justify-center items-center'>
                <h3 className='font-[sans] text-sm font-medium'>Active Deals</h3>
                <h1 className='font-[sans] text-5xl font-bold'>10</h1>
                <p className='font-[sans] text-xs text-[#7D7D7D]'>+3 vs last month</p>
              </div>
              <div className='flex flex-col justify-center items-center'>
                <h3 className='font-[sans] text-sm font-medium'>Won</h3>
                <h1 className='font-[sans] text-5xl font-bold'>1</h1>
                <p className='font-[sans] text-xs text-[#7D7D7D]'>+1 vs last month</p>
              </div>
              {/* <p className='font-[sans] text-xs text-[#7D7D7D] italic'>"two deals moved to proposal this week"</p> */}
            </div>

          </div>
        </div>
      </div>
      
    </div>
  )
}

export default DashboardOverview
