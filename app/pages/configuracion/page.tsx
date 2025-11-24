import Link from "next/link";

export default function Configuracion() {
  return (
    <main className="px-3">
      <div className="bg-linear-to-t from-sky-500 to-blue-500 p-3 rounded-2xl grid grid-rows-6 grid-cols-7 gap-5 h-[80vh]">
        <h3 className="col-span-7 flex items-center justify-center font-bold text-xl text-white">CONFIGURACIÓN</h3>
        <div className="col-span-7 row-span-4 flex flex-col gap-6 items-center justify-center font-bold text-xl">
            <Link href="/pages/config_bascula" className="text-blue-500 bg-white p-3 rounded-lg font-bold flex items-center justify-center hover:bg-blue-600 hover:text-white border-2 border-orange-300 w-1/2 text-center">
                CONFIGURACIÓN DE BÁSCULA
            </Link>
            <Link href="/pages/precios" className="text-blue-500 bg-white p-3 rounded-lg font-bold flex items-center justify-center hover:bg-blue-600 hover:text-white border-2 border-orange-300 w-1/2 text-center">
                PRECIFICACIÓN
            </Link>
        </div>
      </div>
      
    </main>
  );
}