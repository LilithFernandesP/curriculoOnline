import Bio from "@/components/Bio";
import Conhecimentos from "@/components/Conhecimentos";
import Repositorios from "@/components/repositorios";
import More from "@/components/More";
import Contatos from "@/components/contatos";


export default function Home() {


    return (
        <div className="flex flex-col w-full items-center justify-center">
            <div className="flex flex-col m-10 items-center flex-wrap gap-16 w-[80%]">
                <Bio/>
                <Conhecimentos/>
                <Repositorios/>
                <Contatos/>
            </div>
        </div>
    );
}
