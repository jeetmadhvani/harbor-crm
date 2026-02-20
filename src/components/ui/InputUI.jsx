import React from 'react'

const InputUI = ({label, name, register, required, placeholder, type}) => {

    return (
        <div className='flex flex-col w-full'>
            <label className='text-lg font-medium' htmlFor="lead-name">{label}</label>
            <input
            type={`${type}`}
             {...(register ? register(name,{required}) : {})} 
             id={`lead-${name}`} 
             placeholder={placeholder} 
             className='rounded-sm bg-white border border-[#7D7D7D] text-xl px-3 py-1 w-full'  />
        </div>
    )
}

export default InputUI
