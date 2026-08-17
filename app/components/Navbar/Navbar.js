'use client'
import React from 'react'
import Link from 'next/link'
import { useState } from 'react'

import { navLinks } from '@/app/constants'
import { MdArrowOutward } from "react-icons/md";
import { BiMenuAltLeft } from "react-icons/bi";
import './Navbar.scss'

function Navbar() {
    const [isActive, setIsActive] = useState('Home');
    
  return (
    <header>
        <nav>
            <p className='logo'>Mercy<span>.</span></p>
            
            <ul>
                {navLinks.map((link) => (
                    <li key={link.title}
                        onClick={() => setIsActive(link.title)}
                        className={`${isActive === link.title ? 'active' : ''}`}
                    >
                        <Link href={`#${link.href}`}>{link.title}</Link>
                    </li>
                ))}
            </ul>

            <Link href="/" className='hire-me-btn'>
                <span>Hire me</span>
                <MdArrowOutward />
            </Link>

            <BiMenuAltLeft size={30} className='menu-icon'/>
           
        </nav>
    </header>
  )
}

export default Navbar
