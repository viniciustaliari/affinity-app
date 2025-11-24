
import Image from "next/image";

export default function Programas() {
  return (
    <main className="px-3">
      <div className="bg-linear-to-t from-sky-500 to-blue-500 p-3 rounded-2xl flex h-[80vh] gap-10 justify-center items-center">
        <div className="flex flex-col items-center justify-left w-3/5 ms-10">
            <div className="w-full">
                <div className="w-full bg-blue-800 flex flex-row items-center justify-center p-1 font-bold text-xl text-white">
                    PESO/ALTURA
                </div>
                <div className="col-span-2 bg-white p-3 flex flex-row items-center gap-3 col-start-6 cursor-pointer justify-left ps-10">
                    <Image src="/img/play_blue.png" alt="Programa 1" width={50} height={100} className=""/>
                    <p className="font-bold text-2xl text-center">Mi programa ALTURA</p>
                </div>
            </div>
            <div className="w-full">
                <div className="w-full bg-blue-800 flex flex-row items-center justify-center p-1 font-bold text-xl text-white">
                    BLOOD PRESSURE
                </div>
                <div className="col-span-2 bg-white p-3 flex flex-row items-center gap-3 col-start-6 cursor-pointer justify-left ps-10">
                    <Image src="/img/play_blue.png" alt="Programa 1" width={50} height={100} className=""/>
                    <p className="font-bold text-2xl text-center">Mi programa BLOOD PRESSURE</p>
                </div>
            </div>
            <div className="w-full">
                <div className="w-full bg-blue-800 flex flex-row items-center justify-center p-1 font-bold text-xl text-white">
                    OXI
                </div>
                <div className="col-span-2 bg-white p-3 flex flex-row items-center gap-3 col-start-6 cursor-pointer justify-left ps-10">
                    <Image src="/img/play_blue.png" alt="Programa 1" width={50} height={100} className=""/>
                    <p className="font-bold text-2xl text-center">Mi programa OXI</p>
                </div>
            </div>
            <div className="w-full">
                <div className="w-full bg-blue-800 flex flex-row items-center justify-center p-1 font-bold text-xl text-white">
                    IMG
                </div>
                <div className="col-span-2 bg-white p-3 flex flex-row items-center gap-3 col-start-6 cursor-pointer justify-left ps-10">
                    <Image src="/img/play_blue.png" alt="Programa 1" width={50} height={100} className=""/>
                    <p className="font-bold text-2xl text-center">Mi programa IMG</p>
                </div>
            </div>
            <div className="w-full">
                <div className="w-full bg-blue-800 flex flex-row items-center justify-center p-1 font-bold text-xl text-white">
                    PUBLICIDAD
                </div>
                <div className="col-span-2 bg-white p-3 flex flex-row items-center gap-3 col-start-6 cursor-pointer justify-left ps-10">
                    <Image src="/img/play_blue.png" alt="Programa 1" width={50} height={100} className=""/>
                    <p className="font-bold text-2xl text-center">Mi programa de PUBLICIDAD</p>
                </div>
            </div>
            
            
        </div>


        <div className="flex flex-col w-2/5 gap-10">
            <a href="/pages/editar_programa" className=" bg-white rounded-2xl p-3 flex flex-row items-center gap-3 cursor-pointer justify-left me-5 shadow-xl/20 hover:bg-blue-800 hover:text-white">
                <Image src="/img/plus.png" alt="Programa 1" width={50} height={100} className=""/>
                <p className="font-bold text-2xl text-center">Añadir un nuevo programa</p>
            </a>
            <a className=" bg-white rounded-2xl p-3 flex flex-row items-center gap-3 cursor-pointer justify-left me-5 shadow-xl/20 hover:bg-blue-800 hover:text-white">
                <Image src="/img/trash.png" alt="Programa 1" width={50} height={100} className=""/>
                <p className="font-bold text-2xl text-center">Eliminar programa</p>
            </a>
            <a className=" bg-white rounded-2xl p-3 flex flex-row items-center gap-3 cursor-pointer justify-left me-5 shadow-xl/20 hover:bg-blue-800 hover:text-white">
                <Image src="/img/send.png" alt="Programa 1" width={50} height={100} className=""/>
                <p className="font-bold text-2xl text-center">Enviar programa</p>
            </a>
            <a href="/pages/editar_programa" className=" bg-white rounded-2xl p-3 flex flex-row items-center gap-3 cursor-pointer justify-left me-5 shadow-xl/20 hover:bg-blue-800 hover:text-white">
                <Image src="/img/edit.png" alt="Programa 1" width={50} height={100} className=""/>
                <p className="font-bold text-2xl text-center">Editar programa</p>
            </a>
            <a className=" bg-white rounded-2xl p-3 flex flex-row items-center gap-3 cursor-pointer justify-left me-5 shadow-xl/20 hover:bg-blue-800 hover:text-white">
                <Image src="/img/play_green.png" alt="Programa 1" width={50} height={100} className=""/>
                <p className="font-bold text-2xl text-center">Ver un preview</p>
            </a>
        </div>
      </div>
      
    </main>
  );
}