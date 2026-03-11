import React from 'react';
import { NavLink } from 'react-router-dom';
import { MdOutlineNewspaper } from "react-icons/md";

const Header:React.FC = () => {
  return (
    <header className='w-full bg-blue-600'>
        <div className='p-4 flex justify-between items-center'>
            <div className='text-white flex gap-2 items-center'>
                <MdOutlineNewspaper size={40} />
                <p className='text-2xl'>NEWZ</p>
            </div>
            <nav className='flex flex-col md:flex-row gap-4 md:gap-8 text-lg text-white-500'>
                <NavLink
                    to={"/"}
                    className="text-white hover:text-blue-400 transition duration-300"
                >
                    Home
                </NavLink>
                <NavLink
                    to={"/discover"}
                    className="text-white hover:text-blue-400 transition duration-300"
                >
                    Discover
                </NavLink>
                <NavLink
                    to={"/about"}
                    className="text-white hover:text-blue-400 transition duration-300"
                >
                    About
                </NavLink>
                <NavLink
                    to={"/contact"}
                    className="text-white hover:text-blue-400 transition duration-300"
                >
                    Contact
                </NavLink>
            </nav>
        </div>
    </header>
  )
}

export default Header;