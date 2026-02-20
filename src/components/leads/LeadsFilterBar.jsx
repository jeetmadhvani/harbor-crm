
import { Search } from 'lucide-react'

const LeadsFilterBar = ({leads, setActive, active}) => {

    

    return (
        <div className='w-full h-fit flex gap-2 items-center'>
            <div className='bg-white h-10 w-full rounded-full border gap-2 border-[#7D7D7D] flex items-center p-2' >
                <Search size={24} />
                <input className='w-full' placeholder='search by name or company...' type="text" name="" id="" />
            </div>
            <div onClick={()=>setActive("all")}
            className={`${active === "all" ? 'bg-black text-white' : 'bg-white text-black'} h-10 rounded-full border border-[#7D7D7D] flex items-center px-5 py-3 transtion-all ease duration-200 cursor-pointer`}>
                <h3>all</h3>
            </div>
            <div onClick={()=>setActive("new")}
            className={`${active === "new" ? 'bg-black text-white' : 'bg-white text-black'} h-10 rounded-full border border-[#7D7D7D] flex items-center px-5 py-3 transtion-all ease duration-200 cursor-pointer`}>
                <h3>new</h3>
            </div>
            <div onClick={()=>setActive("contacted")}
            className={`${active === "contacted" ? 'bg-black text-white' : 'bg-white text-black'} h-10 rounded-full border border-[#7D7D7D] flex items-center px-5 py-3 transtion-all ease duration-200 cursor-pointer`}>
                <h3>contacted</h3>
            </div>
            <div onClick={()=>setActive("active")}
            className={`${active === "active" ? 'bg-black text-white' : 'bg-white text-black'} h-10 rounded-full border border-[#7D7D7D] flex items-center px-5 py-3 transtion-all ease duration-200 cursor-pointer`}>
                <h3>active</h3>
            </div>
            <div onClick={()=>setActive("won")}
            className={`${active === "won" ? 'bg-black text-white' : 'bg-white text-black'} h-10 rounded-full border border-[#7D7D7D] flex items-center px-5 py-3 transtion-all ease duration-200 cursor-pointer`}>
                <h3>won</h3>
            </div>
            <div onClick={()=>setActive("lost")}
            className={`${active === "lost" ? 'bg-black text-white' : 'bg-white text-black'} h-10 rounded-full border border-[#7D7D7D] flex items-center px-5 py-3 transtion-all ease duration-200 cursor-pointer`}>
                <h3>lost</h3>
            </div>

        </div>
    )
}

export default LeadsFilterBar
