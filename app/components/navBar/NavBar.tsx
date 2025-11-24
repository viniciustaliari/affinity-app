import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function NavBar() {

    return(
        <header className="p-3 flex justify-between">
            <Link href="/">
                <Image 
                    src="/img/logo.png" 
                    alt="Affinity Logo" 
                    width={100}
                    height={50} 
                />
            </Link>
            <nav className="flex">
                <ul className="flex gap-4 mr-4 bg-gray-500 rounded-4xl align-center p-1 justify-center">
                    <li className="flex">
                        <Link className="flex items-center border-2 border-blue-400 justify-center px-6 rounded-4xl text-white hover:bg-blue-400" href="/">INICIO</Link>
                    </li>
                    <li className="flex">
                        <Link className="flex items-center border-2 border-blue-400 justify-center px-6 rounded-4xl text-white hover:bg-blue-400" href="/pages/tickets">TICKETS</Link>
                    </li>
                    <li className="flex">
                        <Link className="flex items-center border-2 border-blue-400 justify-center px-6 rounded-4xl text-white hover:bg-blue-400" href="/pages/programas">PROGRAMAS</Link>
                    </li>
                    <li className="flex">
                        <Link className="flex items-center border-2 border-blue-400 justify-center px-6 rounded-4xl text-white hover:bg-blue-400" href="/pages/programas_clp">CLP</Link>
                    </li>
                    <li className="flex">
                        <Link className="flex items-center border-2 border-blue-400 justify-center px-6 rounded-4xl text-white hover:bg-blue-400" href="/about">DISPOSITIVOS</Link>
                    </li>
                    <li className="flex">
                        <Link className="flex items-center border-2 border-blue-400 justify-center px-6 rounded-4xl text-white hover:bg-blue-400" href="/pages/informacion">INFORMACIÓN</Link>
                    </li>
                </ul>
                 <Link className="flex bg-gray-500 rounded-4xl items-center px-3 text-white hover:bg-blue-400" href="/pages/configuracion">
                    <Image 
                        src="/img/config.png" 
                        alt="User Icon" 
                        width={27}
                        height={30} 
                    />
                 </Link>
            </nav>
        </header>
    )
}