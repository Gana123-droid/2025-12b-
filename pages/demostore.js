import React from "react";
import Image from 'next/image';


export default function Lobby() {
    
    return (
        <div className="w-full h-screen bg-zinc-900 flex items-center justify-center flex flex-col justify-start">
            <div className="flex justify-start w-full h-[75px] items-center flex-row">
                <div className="ml-5 border border-slate-800 rounded-lg bg-white flex items-center">
    <img 
        className="max-w-full m-1"
        src="https://loodibee.com/wp-content/uploads/Adidas-Logo.png" 
        width="30" 
        height="30" 
        alt="Adidas Logo"
    />
</div>
<div className="flex flex-row items-center gap-6 ml-3 w-[400px] h-full">
    <p className="font-bold text-sm ">ACME STORE</p>
    <p className="text-black text-gray-400 font-serif">All</p>
    <p className="text-black text-gray-400 font-serif">Shirts</p>
    <p className="text-black text-gray-400 font-serif">Stickers</p>
    </div>
    <div className="h-1/2 w-[500px] border border-zinc-800 rounded-md text-zinc-500 items-center flex text-sm pl-3">Search for products...</div>
    <img 
    className=""
    src=""
    width=""
    height=""
    alt=""
    />

                
            </div>

            <div className="flex justify-start w-full h-[20px] bg-white">

            </div>
            <div className="flex justify-start w-full h-[20px] bg-blue-200">

            </div>
        </div>
    );
}
