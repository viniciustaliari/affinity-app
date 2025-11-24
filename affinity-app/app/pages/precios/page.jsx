import Link from "next/link";

export default function Configuracion() {
  return (
    <main className="px-3">
      <div className="bg-linear-to-t from-sky-500 to-blue-500 p-3 rounded-2xl grid grid-rows-7 grid-cols-7 gap-5 h-[80vh]">
        <h3 className="col-span-7 flex items-center justify-center font-bold text-xl text-white">INFORMACIÓN</h3>
        <div className="col-span-3 col-start-3 flex gap-6 items-center justify-between font-bold text-xl">
            <p className="text-white">PESO/ALTURA</p>
            <form action="" className="flex flex-row gap-5 items-center justify-center">
                <input type="text" placeholder="2,50€" className=" p-3 rounded-lg text-center bg-white w-1/4"/>
                <button className="bg-green-400 p-3 rounded-lg cursor-pointer w-2/4 hover:bg-green-500 hover:text-white shadow-xl/20">Actualizar</button>
            </form>
        </div>
        <div className="col-span-3 col-start-3 flex gap-6 items-center justify-between font-bold text-xl">
            <p className="text-white">BLOOD PRESSURE</p>
            <form action="" className="flex flex-row gap-5 items-center justify-center">
                <input type="text" placeholder="2,50€" className=" p-3 rounded-lg text-center bg-white w-1/4"/>
                <button className="bg-green-400 p-3 rounded-lg cursor-pointer w-2/4 hover:bg-green-500 hover:text-white shadow-xl/20">Actualizar</button>
            </form>
        </div>
        <div className="col-span-3 col-start-3 flex gap-6 items-center justify-between font-bold text-xl">
            <p className="text-white">OXI</p>
            <form action="" className="flex flex-row gap-5 items-center justify-center">
                <input type="text" placeholder="2,50€" className=" p-3 rounded-lg text-center bg-white w-1/4"/>
                <button className="bg-green-400 p-3 rounded-lg cursor-pointer w-2/4 hover:bg-green-500 hover:text-white shadow-xl/20">Actualizar</button>
            </form>
        </div>
        <div className="col-span-3 col-start-3 flex gap-6 items-center justify-between font-bold text-xl">
            <p className="text-white">IMG</p>
            <form action="" className="flex flex-row gap-5 items-center justify-center">
                <input type="text" placeholder="2,50€" className=" p-3 rounded-lg text-center bg-white w-1/4"/>
                <button className="bg-green-400 p-3 rounded-lg cursor-pointer w-2/4 hover:bg-green-500 hover:text-white shadow-xl/20">Actualizar</button>
            </form>
        </div>
        <div className="col-span-3 col-start-3 flex gap-6 items-center justify-between font-bold text-xl">
            <p className="text-white">TODO</p>
            <form action="" className="flex flex-row gap-5 items-center justify-center">
                <input type="text" placeholder="2,50€" className=" p-3 rounded-lg text-center bg-white w-1/4"/>
                <button className="bg-green-400 p-3 rounded-lg cursor-pointer w-2/4 hover:bg-green-500 hover:text-white shadow-xl/20">Actualizar</button>
            </form>
        </div>
      </div>
      
    </main>
  );
}