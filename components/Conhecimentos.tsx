import React from 'react'
import {DiDocker, DiGit, DiHtml5, DiJava, DiJsBadge, DiMysql, DiReact} from "react-icons/di";
import {RiNextjsFill} from "react-icons/ri";

const Conhecimentos = () => {
    return (
        <div className="flex content-center items-center flex-wrap justify-center gap-7">
            <DiJsBadge className='icon'/>
            <DiReact className='icon'/>
            <RiNextjsFill className='icon'/>
            <DiHtml5 className='icon'/>
            <DiMysql className='icon'/>
            <DiDocker className='icon'/>
            <DiGit className='icon'/>
            <DiJava className='icon'/>
            <img src="csharp.svg" alt="c#" className='icon'/>

        </div>
    )
}
export default Conhecimentos
