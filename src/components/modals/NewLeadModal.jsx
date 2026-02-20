import { X } from 'lucide-react'
import InputUI from '../ui/InputUI'
import DropdownUI2 from '../ui/DropdownUI2'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { SOURCE_OPTIONS, STATUS_OPTIONS } from '../../constants/dropdowns'

const NewLeadModal = ({ openNewLeadModal, onNewLeadModalClose, addLead}) => {

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        watch,
    } = useForm({
        defaultValues: {
            status: "new",
            source: "none"
        }
    });

    const onSubmit = (data) => {
        addLead({
                ...data,
                status: status,
                source: source
            })
        reset()
        onNewLeadModalClose()
    }
    
    const [status, setStatus] = useState("new")
    const [source, setSource] = useState("none")

    return (
        <div className={`inset-0 fixed z-50 flex transition-all duration-500 ${openNewLeadModal ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>

            <div
                className='bg-black/20 inset-0 absolute'
                onClick={onNewLeadModalClose}
            />

            <div className={`ml-auto w-130 h-full bg-white shadow-xl relative flex flex-col gap-12 px-5 py-3 transition-all duration-300 ease-out ${openNewLeadModal ? "translate-x-0" : "translate-x-full"}`}>

                <button type="button" onClick={onNewLeadModalClose} className='w-full flex justify-end cursor-pointer'>
                    <X size={36} />
                </button>

                <div className='flex flex-col gap-6'>

                    <div className='flex justify-center'>
                        <h3 className='text-3xl font-[heading]'>New Lead</h3>
                    </div>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className='font-[sans] flex flex-col gap-12 w-full'
                    >
                        <div className='flex flex-col gap-3 w-full'>

                            <InputUI
                                label="Name"
                                name="name"
                                placeholder="enter lead's name"
                                required
                                register={register}
                            />

                            <InputUI
                                label="Company"
                                name="company"
                                placeholder="enter lead's company"                        
                                required={true}
                                register={register}
                            />

                            <InputUI
                                label="Role"
                                name="role"
                                placeholder="enter lead's role"                                
                                required={true}
                                register={register}
                            />

                            <div className='flex gap-6 items-center justify-between'>
                                <InputUI
                                    label="Deal Value (in $)"
                                    name="dealValue"
                                    placeholder="enter deal value"                                    
                                    required={true}
                                    register={register}
                                />

                                <div className=''>
                                    <h3 className='text-lg font-medium pl-2'>Status</h3>
                                    <DropdownUI2 
                                    label="new"
                                    name="status"
                                    options={STATUS_OPTIONS}
                                    value={status}
                                    onChange={setStatus}
                                    register={register}                                    
                                    />
                                </div>
                            </div>

                            <InputUI
                                label="Email"
                                name="email"
                                placeholder="enter lead's email"                                
                                register={register}
                            />

                            <InputUI
                                label="Contact No."
                                name="phone"
                                placeholder="enter lead's contact no."                                
                                register={register}
                            />

                            <div className='flex gap-6 items-center'>
                                <div className=''>
                                    <h3 className='text-lg font-medium pl-2'>Source</h3>
                                    <DropdownUI2 
                                    label="source"
                                    name="source"
                                    register={register}
                                    options={SOURCE_OPTIONS}
                                    value={source}
                                    onChange={setSource}/>
                                </div>

                                <div className=''>
                                    <h3 className='text-lg font-medium pl-2'>Next Followup</h3>
                                    <DropdownUI2 
                                    label="Next Followup"
                                    name="nextFollowup"
                                    register={register}
                                    value={watch("status")}
                                    onChange={(newStatus) => setStatus(newStatus)} />
                                </div>
                            </div>

                        </div>

                        <div className='flex gap-3 w-full justify-end'>

                            <button
                                type="button"
                                onClick={onNewLeadModalClose}
                                className='border border-[#7D7D7D] w-fit h-10 text-lg px-4 py-1 rounded-full bg-white transition-all duration-200 hover:shadow-lg/5 ease-out hover:-translate-y-0.5 hover:scale-102 active:scale-98 active:translate-y-0 active:shadow-sm'
                            >
                                cancel
                            </button>

                            <button
                                type="submit"
                                className='border border-[#7D7D7D] w-fit h-10 text-lg px-4 py-1 rounded-full bg-[#FFEE00] transition-all duration-200 hover:shadow-lg/5 ease-out hover:-translate-y-0.5 hover:scale-102 active:scale-98 active:translate-y-0 active:shadow-sm' >

                                create lead
                            </button>

                        </div>

                    </form>

                </div>
            </div>
        </div>
    )
}

export default NewLeadModal