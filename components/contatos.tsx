import React from 'react'
import {FaDiscord, FaWhatsapp} from "react-icons/fa";

const Contatos = () => {
    return (
        <div >
            <h1 className='p-4 text-2xl text-[#F9E0F5]'>Contatos</h1>
            <div className="flex flex-col gap-5 scale-95 hover:scale-100 transition-all">
                <a
                    href="https://wa.me/31988811294"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-[#831B19]  px-5 py-3 rounded-2xl shadow-xs hover:shadow-xl shadow-[#F9E0F5] hover:bg-[#9d2220] transition-all"
                >
                    <FaWhatsapp className="text-2xl" />
                    Me chame no WhatsApp
                </a>
            </div>

        </div>
    )
}
export default Contatos
