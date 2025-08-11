import React from 'react'
import Image from "next/image";

const Repositorios = async () => {



    return (
        <div className="flex flex-col w-full gap-1">
            <h1 className='p-4 text-2xl text-[#F9E0F5]'>Últimos Projetos</h1>
            <div className="flex gap-1 w-full ">
                <div
                    className="relative w-full bg-[url('/catwiseEx.png')] bg-cover bg-center transition-all duration-300 scale-95 hover:scale-100 hover:opacity-100"
                >
                    <div
                        className="absolute inset-0 flex items-end opacity-0 hover:opacity-100 transition-opacity duration-300 bg-[#1A0516]/50">
                        <a href='#' className="text-[#31F0AF]  p-25 text-2xl font-bold">CatWise</a>
                    </div>
                </div>
                <div className="md:flex gap-1 hidden flex-col w-[50%]">
                    <div className="w-full relative">
                        <Image
                            alt="catwiseex"
                            src="/catwisemain.png"
                            width={256}
                            height={128}
                            className="w-full h-full object-cover transition-all duration-300 scale-95 hover:scale-100 bg-[#831B19] hover:opacity-50 "
                        />

                    </div>

                    <div className="  w-full">
                        <Image
                            alt="catwiseex"
                            src="/catwiseinterview.png"
                            width={256}
                            height={128}
                            className="w-full h-full object-cover transition-all duration-300 scale-95 hover:scale-100 bg-[#831B19] hover:opacity-50"
                        />
                    </div>
                </div>
            </div>
            <div className="flex gap-1">
                <div
                    className="relative w-full bg-[url('/mocatEx.png')] bg-cover bg-center transition-all duration-300 scale-95 hover:scale-100 hover:opacity-100"
                >
                    <div
                        className="absolute inset-0 flex items-end opacity-0 hover:opacity-100 transition-opacity duration-300 bg-[#1A0516]/50">
                        <a href='#' className="text-[#31F0AF]  p-25 text-2xl font-bold">Mocat</a>
                    </div>
                </div>

                <div className="w-full">
                    <Image
                        alt="catwiseex"
                        src="/mocatfilm.png"
                        width={256}
                        height={128}
                        className="w-full h-full object-cover transition-all duration-300 scale-95 hover:scale-100 bg-[#831B19] hover:opacity-50"
                    />
                </div>
            </div>
        </div>
    )
}
export default Repositorios
