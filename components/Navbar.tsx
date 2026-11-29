"use client";

import Link from 'next/link'
import React from 'react'
import { usePathname } from 'next/navigation';

const links =[
    {href:"/", label:"Browse"},
    {href:"/watchlist",label:"My Watchlist"}
]
const Navbar = () => {

    const pathname = usePathname()
  return (
    <header className='sticky top-0 z-20 border-b border-line bg-page/90 backdrop-blur'>
        <nav className='mx-auto flex justify-between max-w-7xl items-center px-4 h-14'>
            <Link href="/" className='text-lg font-bold'>
                Watch<span className='text-brand'>Nest</span>
            </Link>

            <ul className='flex gap-6 text-sm items-center '>
                {links.map((link)=>(
                    <li key={link.href}>
                        <Link href={link.href} className={pathname === link.href?"text-brand":"text-muted hover:text-white"}>
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    </header>
  )
}

export default Navbar