import { DogIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
    return (
        <header>
            <nav>
                <Link href="/" className='logo'>
                    <DogIcon width={24} height={24} />
                    <p>DevEvents</p>

                </Link>


                <ul>
                    <Link href='/'>Home</Link>
                    <Link href='/'>Events</Link>
                    <Link href='/'>About</Link>
                </ul>

            </nav>
        </header>
    )
}

export default Navbar