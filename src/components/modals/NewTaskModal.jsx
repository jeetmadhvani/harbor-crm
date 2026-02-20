import { X } from 'lucide-react'
import React, { useState } from 'react'
import InputUI from '../ui/InputUI'
import DropdownUI2 from '../ui/DropdownUI2'
import { useForm } from 'react-hook-form'
import LeadDropdown from '../ui/LeadDropdown'

const NewTaskModal = ({ openNewTaskModal, onNewTaskModalClose, tasks, addTask, leads }) => {

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    const onSubmit = (data) => {
        addTask({
            ...data,
            leadId: selectedLeadId,
            completed: false,
            status: "open"
        })
        reset()
        onNewTaskModalClose()
    }

    const [selectedLeadId, setSelectedLeadId] = useState("")

    return (
        <div className={`inset-0 fixed z-50 flex transition-all duration-500 ${openNewTaskModal ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
            <div
                className='bg-black/20 inset-0 absolute '
                onClick={onNewTaskModalClose}>
            </div>
            <div className={`ml-auto w-130 h-full bg-white shadow-xl relative flex flex-col gap-12 px-5 py-3 transition-all duration-300 ease-out ${openNewTaskModal ? "translate-x-0" : "translate-x-full"}`}>
                <button onClick={onNewTaskModalClose} className='w-full flex justify-end cursor-pointer'>
                    <X size={36} />
                </button>
                <div className={`flex flex-col gap-6 `}>
                    <div className='flex justify-center'>
                        <h3 className='text-3xl font-[heading]'>New Task</h3>
                    </div>
                    <div >
                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className='font-[sans] flex flex-col gap-12 w-full' action="">
                            <div className='flex flex-col gap-3 w-full'>

                                <LeadDropdown
                                    name="name"
                                    label="name"
                                    onChange={setSelectedLeadId}
                                    register={register}
                                    leads={leads} />
                                <InputUI
                                    label='Task'
                                    name='task'
                                    required
                                    register={register}
                                    placeholder={`e.g. Schedule intro call`} />
                                <div className='flex gap-6 items-center'>
                                    <div className='w-1/2'>
                                        <InputUI
                                            label="Due Date"
                                            name="dueDate"
                                            type="date"
                                            register={register}
                                            placeholder={'YYYY-MM-DD'}
                                        />
                                    </div>
                                    <div className='w-1/2'>
                                        <InputUI
                                            label="Due Time"
                                            name="dueTime"
                                            type="time"
                                            register={register} 
                                            placeholder={'HH:mm'}/>
                                    </div>
                                </div>

                            </div>
                            <div className='flex gap-3 w-full justify-end'>
                                <button onClick={onNewTaskModalClose} className='border border-[#7D7D7D] w-fit h-10 text-lg px-4 py-1 rounded-full bg-white transition-all duration-200 hover:shadow-lg/5 ease-out hover:-translate-y-0.5 hover:scale-102 active:scale-98 active:translate-y-0 active:shadow-sm'>cancel</button>
                                <button type='submit' className='border border-[#7D7D7D] w-fit h-10 text-lg px-4 py-1 rounded-full bg-[#FFEE00] transition-all duration-200 hover:shadow-lg/5 ease-out hover:-translate-y-0.5 hover:scale-102 active:scale-98 active:translate-y-0 active:shadow-sm'>create task</button>
                            </div>

                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NewTaskModal
