import React from 'react'
import Image from "next/image";

const Bio = () => {
    return (
        <div
            className="flex gap-9 items-center flex-wrap md:flex-nowrap  p-5 justify-center inset-ring-1 inset-ring-[#E988D4]/20 ">
            <div>
                <Image alt="perfil" src="/perfilPhoto.png" height={290} width={290}
                       className="rounded-full border-3 border-[#F9E0F5] shadow-2xl  shadow-[#E988D4]"/>
            </div>
            <div className="flex flex-col gap-2.5 ">
                <div className="flex flex-col w-full gap-2.5">
                    <h1 className='text-[64px]  font-thin '>Lilith Fernandes</h1>
                    <hr className="border-[#31F0AF]"/>
                    <div className='redes md:w-[80%] overflow-hidden'>
                        <div className="flex content-center items-center w-[80%]">
                            <ul className="flex gap-4">
                                <li>
                                    <a href="https://github.com/LilithFernandesP"
                                       target="_blank">
                                        <Image alt='github' src='/github-mark.svg' width={25}
                                               height={25}/>
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.linkedin.com/in/lilith-fernandes-44a36a362"
                                       target="_blank">
                                        <Image alt='linkedin' src='/linkedin.svg' width={25} height={25}/></a>
                                </li>

                            </ul>
                        </div>
                    </div>
                </div>
                <div className="bio flex gap-4 flex-col">
                    <p className='text-[16px]'>
                        <span
                            className='text-[#E988D4]'>desenvolvedora full stack, Sistemas de Informação na PUC Minas</span>
                    </p>
                    <div className='flex gap-2 flex-col'>
                        <p className='text-[16px] text-[#F9E0F5]'>
                            atualmente no 4º período, com aulas no turno da noite.
                        </p>
                        <p className='text-[16px] text-[#F9E0F5]'>
                            Apaixonada por programação de softwares, atuo tanto no front-end quanto no back-end,
                            desenvolvendo soluções completas e bem estruturadas.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Bio
