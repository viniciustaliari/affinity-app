
import Image from "next/image";
import Link from "next/link";

export default function ProgramasCLP() {
  return (
    <main className="px-3">
      <div className="bg-linear-to-t from-sky-500 to-blue-500 p-3 rounded-2xl flex h-[80vh] gap-10 justify-center items-center">
        <div className="flex flex-col items-center justify-left w-3/5 ms-10 bg-white rounded-2xl p-5 gap-5 h-[70vh]">
            <div className="w-full flex flex-row justify-between items-center">
                <div className="col-span-2 bg-white p-3 flex flex-row items-center gap-3 col-start-6 justify-left ps-10">
                    <Image src="/img/gift.png" alt="Programa 1" width={50} height={100} className=""/>
                    <p className="font-bold text-2xl text-center">PROMOCIÓN A</p>
                </div>
                <div className="col-span-2 bg-white p-3 flex flex-row items-center gap-3 col-start-6 justify-left ps-10">
                    <p className="font-bold text-2xl text-center">10%</p>
                    <Image src="/img/lapiz.png" alt="Programa 1" width={25} height={100} className="cursor-pointer"/>
                </div>
            </div>
            <div className="w-full flex flex-row justify-between items-center">
                <div className="col-span-2 bg-white p-3 flex flex-row items-center gap-3 col-start-6 justify-left ps-10">
                    <Image src="/img/gift.png" alt="Programa 1" width={50} height={100} className=""/>
                    <p className="font-bold text-2xl text-center">PROMOCIÓN B</p>
                </div>
                <div className="col-span-2 bg-white p-3 flex flex-row items-center gap-3 col-start-6 justify-left ps-10">
                    <p className="font-bold text-2xl text-center">10%</p>
                    <Image src="/img/lapiz.png" alt="Programa 1" width={25} height={100} className="cursor-pointer"/>
                </div>
            </div>
            <div className="w-full flex flex-row justify-between items-center">
                <div className="col-span-2 bg-white p-3 flex flex-row items-center gap-3 col-start-6 justify-left ps-10">
                    <Image src="/img/gift.png" alt="Programa 1" width={50} height={100} className=""/>
                    <p className="font-bold text-2xl text-center">PROMOCIÓN C</p>
                </div>
                <div className="col-span-2 bg-white p-3 flex flex-row items-center gap-3 col-start-6 justify-left ps-10">
                    <p className="font-bold text-2xl text-center">10%</p>
                    <Image src="/img/lapiz.png" alt="Programa 1" width={25} height={100} className="cursor-pointer"/>
                </div>
            </div>
        </div>


        <div className="flex flex-col w-2/5 gap-5 h-[70vh]">
            <Link href="/pages/nueva_promo" className="text-blue-500 bg-white p-5 rounded-lg font-bold flex items-center justify-center hover:bg-blue-600 hover:text-white border-2 border-orange-300 w-full text-center">
                NUEVO PROGRAMA DE FIDELIZACIÓN
            </Link>
            <Link href="/pages/nueva_promo" className="text-blue-500 bg-white p-5 rounded-lg font-bold flex items-center justify-center hover:bg-blue-600 hover:text-white border-2 border-orange-300 w-full text-center">
                EDITAR PROGRAMA
            </Link>
            <Link href="/pages/programas_clp" className="text-blue-500 bg-white p-5 rounded-lg font-bold flex items-center justify-center hover:bg-blue-600 hover:text-white border-2 border-orange-300 w-full text-center">
                ELIMINAR PROGRAMA
            </Link>
        </div>
      </div>
      
    </main>
  );
}