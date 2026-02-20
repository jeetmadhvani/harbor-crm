import React from 'react'
import {
  LayoutDashboard,
  ListTodo,
  LogOut,
  MoveLeft,
  SquareKanban,
  UsersRound
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

const Navbar = () => {

  const navItem = (to, Icon, end = false) => (
    <NavLink to={to} end={end} className="relative group">
      {({ isActive }) => (
        <div className="
          h-12 w-12 rounded-full border border-[#7D7D7D]
          flex justify-center items-center
          transform-gpu transition-all duration-200 ease-out
          hover:-translate-y-0.5 hover:shadow-lg
          active:translate-y-0.5 active:scale-95
          bg-white relative overflow-hidden
        ">

          {/* ⭐ MORPH ACTIVE BACKGROUND */}
          {isActive && (
            <motion.div
              layoutId="navbar-active-pill"
              className="absolute inset-0 rounded-full bg-[#FFEE00] scale-110"
              transition={{
                type: "spring",
                stiffness: 500,
                damping: 35
              }}
            />
          )}

          <Icon
            className="
              relative z-10
              group-hover:scale-105
              group-active:scale-95
              transition-all duration-200
            "
            size={24}
          />

        </div>
      )}
    </NavLink>
  )

  return (
    <div className='w-12 h-full flex flex-col justify-between pt-12'>

      {/* Back */}
      <div className='h-12 w-12 rounded-full bg-white border border-[#7D7D7D] flex justify-center items-center'>
        <MoveLeft size={24} />
      </div>

      {/* Nav */}
      <div className='flex flex-col gap-3'>
        {navItem("/", LayoutDashboard, true)}
        {navItem("/leads", UsersRound)}
        {navItem("/deals", SquareKanban)}
        {navItem("/tasks", ListTodo)}
      </div>

      {/* Logout */}
      <div className='h-12 w-12 rounded-full bg-white border border-[#7D7D7D] flex justify-center items-center rotate-180'>
        <LogOut size={24} />
      </div>

    </div>
  )
}

export default Navbar