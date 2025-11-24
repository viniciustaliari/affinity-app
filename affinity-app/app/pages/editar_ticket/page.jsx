
export default function EditarTicket() {
  return (
    <main className="px-3">
      <div className="bg-linear-to-t from-sky-500 to-blue-500 p-3 rounded-2xl grid grid-rows-8 grid-cols-7 gap-5 h-[80vh]">
        <h3 className="col-span-7 flex items-center justify-center font-bold text-xl text-white">EDITAR TICKET</h3>
        <div className="col-span-5 row-span-6 col-start-2 flex gap-6 items-center justify-between font-bold text-xl">
            <form action="" className="flex flex-col gap-5 items-center justify-center w-full">
                <label htmlFor="" className="text-white">Cabecera</label>
                <input type="text" placeholder="LÍNEA 1" className=" p-2 rounded-lg text-center bg-white w-[100%]"/>
                <input type="text" placeholder="LÍNEA 2" className=" p-2 rounded-lg text-center bg-white w-[100%]"/>
                <input type="text" placeholder="LÍNEA 3" className=" p-2 rounded-lg text-center bg-white w-[100%]"/>
                <input type="text" placeholder="LÍNEA 4" className=" p-2 rounded-lg text-center bg-white w-[100%]"/>
                <input type="text" placeholder="LÍNEA 5" className=" p-2 rounded-lg text-center bg-white w-[100%]"/>
                <label htmlFor="" className="text-white">Pie</label>
                <input type="text" placeholder="LÍNEA 1" className=" p-2 rounded-lg text-center bg-white w-[100%]"/>
                <input type="text" placeholder="LÍNEA 2" className=" p-2 rounded-lg text-center bg-white w-[100%]"/>
                <button className="bg-green-400 p-3 rounded-lg cursor-pointer w-3/4 hover:bg-green-500 hover:text-white shadow-xl/20">Actualizar ticket</button>
            </form>
        </div>
      </div>
    </main>
  );
}