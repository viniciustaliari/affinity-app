
import Image from "next/image";
import Link from "next/link";

export default function NuevoPromo() {
  return (
    <main className="px-3">
      <div className="bg-linear-to-t from-sky-500 to-blue-500 p-3 rounded-2xl flex h-[80vh] gap-10 justify-center items-center">

        <form action="" className="w-3/5 flex gap-20 ps-10">
            <div className="w-3/5">
                <label htmlFor="" className="col-span-7 flex items-center justify-start font-bold text-lg text-white ps-3">NOMBRE DE LA PROMOCIÓN</label>
                <input type="text" className="bg-white p-3 rounded-lg font-bold flex items-center justify-center border-2 border-orange-300 w-full text-center  shadow-xl/20"/>
                
                <label htmlFor="" className="col-span-7 flex items-center justify-start font-bold text-lg text-white ps-3 mt-5">FECHA DE INICIO</label>
                <input type="date" className="bg-white p-3 rounded-lg font-bold flex items-center justify-center border-2 border-orange-300 w-full text-center  shadow-xl/20"/>

                <label htmlFor="" className="col-span-7 flex items-center justify-start font-bold text-lg text-white ps-3 mt-5">FECHA DE FIN</label>
                <input type="date" className="bg-white p-3 rounded-lg font-bold flex items-center justify-center border-2 border-orange-300 w-full text-center  shadow-xl/20"/>

                <label htmlFor="" className="col-span-7 flex items-center justify-start font-bold text-lg text-white ps-3 mt-5">CANTIDAD</label>
                <input type="text" className="bg-white p-3 rounded-lg font-bold flex items-center justify-center border-2 border-orange-300 w-full text-center  shadow-xl/20"/>

                <label htmlFor="" className="col-span-7 flex items-center justify-start font-bold text-lg text-white ps-3 mt-5">IMAGEN</label>
                <input type="file" className="bg-white p-3 rounded-lg font-bold flex items-center justify-center border-2 border-orange-300 w-full text-center  shadow-xl/20 cursor-pointer"/>
                
            </div>
            <div className="w-2/5">
                <label htmlFor="" className="col-span-7 flex items-center justify-start font-bold text-lg text-white ps-3">FRECUENCIA %</label>
                <input type="text" className="bg-white p-3 rounded-lg font-bold flex items-center justify-center border-2 border-orange-300 w-full text-center  shadow-xl/20"/>

                <label htmlFor="" className="col-span-7 flex items-center justify-start font-bold text-lg text-white ps-3 mt-5">CLIENTE %</label>
                <input type="text" className="bg-white p-3 rounded-lg font-bold flex items-center justify-center border-2 border-orange-300 w-full text-center  shadow-xl/20"/>

                <label htmlFor="" className="col-span-7 flex items-center justify-start font-bold text-lg text-white ps-3 mt-5">NO CLIENTE %</label>
                <input type="text" className="bg-white p-3 rounded-lg font-bold flex items-center justify-center border-2 border-orange-300 w-full text-center  shadow-xl/20"/>

                <input type="submit" className=" shadow-xl/20 bg-orange-400 text-white text-xl p-3 rounded-lg font-bold flex items-center justify-center border-2 border-orange-300 w-full mt-10 h-[35%] hover:bg-orange-500 cursor-pointer" value={"Guardar Programa"}/>
            </div>
        </form>

        <div className="flex flex-col items-center justify-center w-2/5 ms-10 bg-white rounded-2xl p-5 gap-5 h-[70vh] me-10">
          <Image src="/img/colgate.png" alt="Nueva Promo" width={350} height={150} className="mb-5"/>  
        </div>

      </div>
      
    </main>
  );
}