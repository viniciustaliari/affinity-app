import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="px-3">
      <div className="bg-gray-300 p-3 rounded-2xl grid grid-cols-4 grid-cols-7 gap-5 h-[80vh]">
        <div className="bg-linear-to-t from-sky-500 to-blue-500 rounded-2xl grid-rows-4 grid-cols-3 gap-5 grid p-3 col-span-3">
          <h3 className="col-span-3 flex items-center justify-center font-bold text-xl text-white">Ver informe detallado</h3>
          <Link href="/pages/informe_detallado" className="flex items-center justify-center bg-white p-2 rounded-3xl font-bold hover:bg-blue-600 hover:text-white">
            Peso/Altura
          </Link>
          <Link href="/pages/informe_detallado" className="bg-white p-2 rounded-3xl font-bold flex items-center justify-center hover:bg-blue-600 hover:text-white">
            OXI
          </Link>
          <Link href="/pages/informe_detallado" className="bg-white p-2 rounded-3xl font-bold flex items-center justify-center hover:bg-blue-600 hover:text-white">
            IMG
          </Link>
          <Link href="/pages/informe_detallado" className="bg-white p-2 rounded-3xl font-bold flex items-center justify-center hover:bg-blue-600 hover:text-white">
            Blood  Pressure
          </Link>
          <div className="col-span-2 row-span-2 bg-white rounded-xl flex flex-col items-center justify-center p-3 gap-2">
            <p className="font-bold">TOTAL ESTA SEMANA</p>
            <p className="font-bold text-4xl">23,95€</p>
            <p className="font-bold">BLOOD PRESSURE</p>
          </div>
          <Link href="/pages/informe_detallado" className="bg-white p-2 rounded-3xl font-bold flex items-center justify-center hover:bg-blue-600 hover:text-white">
            TODO
          </Link>
        </div>

        <div className="col-span-4 bg-linear-to-t from-sky-500 to-blue-500 rounded-2xl p-3 text-white">
          <h3 className="col-span-3 flex items-center justify-center font-bold text-2xl">Programas activos</h3>
          <p className="font-bold text-3xl pt-2 ps-10">Peso/Altura: Programa_1</p>
          <p className="font-bold text-3xl pt-2 ps-10">Blood Pressure: Programa_2</p>
          <p className="font-bold text-3xl pt-2 ps-10">Oxi: Programa_3</p>
          <p className="font-bold text-3xl pt-2 ps-10">IMG: Programa_4</p>
          <p className="font-bold text-3xl pt-2 ps-10">Todo: Programa_5</p>
        </div>

        <div className="col-span-3 bg-linear-to-t from-sky-500 to-blue-500 rounded-2xl p-3 text-white">
          Chart
        </div>

        <div className="col-span-4 bg-linear-to-t from-sky-500 to-blue-500 rounded-2xl p-3 text-white">
          <h3 className="col-span-3 flex items-center justify-left font-bold text-2xl ps-10">PROMOCIONES</h3>
          <p className="font-bold text-4xl pt-2 ps-10">Promoción pasta de dientes Colgate</p>
        </div>

        <div className="col-span-3 bg-linear-to-t from-sky-500 to-blue-500 rounded-2xl p-3 text-white">
          <h3 className="col-span-3 flex items-center justify-left font-bold text-2xl ps-10">TOTAL GENERADO HOY</h3>
          <p className="font-bold text-5xl pt-2 text-center">122,25€</p>
        </div>

        <div className="col-span-2 bg-linear-to-t from-sky-500 to-blue-500 rounded-2xl p-3 text-white">
          <h3 className="col-span-3 flex items-center justify-left font-bold text-2xl ps-10">DISPOSITIVOS CONECTADOS</h3>
          <p className="font-bold text-5xl pt-2 text-left ps-10">IP: 128.132.1.3</p>
        </div>
        <div className="col-span-2 bg-linear-to-t from-green-500 to-green-700 rounded-2xl p-3 text-white">
          <h3 className="col-span-3 flex items-center justify-left font-bold text-2xl ps-10">ESTADO DE LA BASE DE DATOS</h3>
          <p className="font-bold text-5xl pt-2 text-left ps-10">CONECTADO</p>
        </div>
      </div>
      
    </main>
  );
}
