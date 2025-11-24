
import Image from "next/image";

export default function EditarPrograma() {
  return (
    <main className="px-3">
      <div className="bg-linear-to-t from-sky-500 to-blue-500 p-3 rounded-2xl flex h-[80vh] gap-10 justify-center items-center">
        <div className="flex flex-col items-center justify-left w-3/5 ms-10 bg-white rounded-2xl p-5 gap-5 h-[70vh]">
            <div className="w-full">
                <div className="col-span-2 bg-white p-3 flex flex-row items-center gap-3 col-start-6 justify-left ps-10">
                    <Image src="/img/video.png" alt="Programa 1" width={40} height={100} className=""/>
                    <p className="font-bold text-2xl text-center">foto.jpg</p>
                </div>
            </div>
            <div className="w-full">
                <div className="col-span-2 bg-white p-3 flex flex-row items-center gap-3 col-start-6 justify-left ps-10">
                    <Image src="/img/dialog.png" alt="Programa 1" width={40} height={100} className=""/>
                    <p className="font-bold text-2xl text-center">Mi texto personalizado</p>
                </div>
            </div>
            <div className="w-full">
                <div className="col-span-2 bg-white p-3 flex flex-row items-center gap-3 col-start-6 ustify-left ps-10">
                    <Image src="/img/img.png" alt="Programa 1" width={50} height={100} className=""/>
                    <p className="font-bold text-2xl text-center">Foto3.png</p>
                </div>
            </div>
            
        </div>


        <div className="flex flex-col w-2/5 gap-5">
            <div className=" bg-white rounded-2xl p-3 flex flex-row items-center gap-3 cursor-pointer justify-left me-5 shadow-xl/20 hover:bg-blue-800 hover:text-white">
                <Image src="/img/plus.png" alt="Programa 1" width={50} height={100} className=""/>
                <p className="font-bold text-2xl text-center">Añadir imagen</p>
            </div>
            <div className=" bg-white rounded-2xl p-3 flex flex-row items-center gap-3 cursor-pointer justify-left me-5 shadow-xl/20 hover:bg-blue-800 hover:text-white">
                <Image src="/img/edit_txt.png" alt="Programa 1" width={50} height={100} className=""/>
                <p className="font-bold text-2xl text-center">Añadir texto</p>
            </div>
            <div className=" bg-white rounded-2xl p-3 flex flex-row items-center gap-3 cursor-pointer justify-left me-5 shadow-xl/20 hover:bg-blue-800 hover:text-white">
                <Image src="/img/add_video.png" alt="Programa 1" width={50} height={100} className=""/>
                <p className="font-bold text-2xl text-center">Añadir video</p>
            </div>
            <div className=" bg-white rounded-2xl p-3 flex flex-row items-center gap-3 cursor-pointer justify-left me-5 shadow-xl/20 hover:bg-blue-800 hover:text-white">
                <Image src="/img/context.png" alt="Programa 1" width={50} height={100} className=""/>
                <p className="font-bold text-2xl text-center">Seleccionar contexto</p>
            </div>
            <div className=" bg-white rounded-2xl p-3 flex flex-row items-center gap-3 cursor-pointer justify-left me-5 shadow-xl/20 hover:bg-blue-800 hover:text-white">
                <Image src="/img/play_green.png" alt="Programa 1" width={50} height={100} className=""/>
                <p className="font-bold text-2xl text-center">Preview</p>
            </div>
            <div className=" bg-white rounded-2xl p-3 flex flex-row items-center gap-3 cursor-pointer justify-left me-5 shadow-xl/20 hover:bg-blue-800 hover:text-white">
                <Image src="/img/trash.png" alt="Programa 1" width={50} height={100} className=""/>
                <p className="font-bold text-2xl text-center">Borrar programa</p>
            </div>
            <a href="/pages/programas" className=" bg-white rounded-2xl p-3 flex flex-row items-center gap-3 cursor-pointer justify-left me-5 shadow-xl/20 hover:bg-blue-800 hover:text-white">
                <Image src="/img/save.png" alt="Programa 1" width={50} height={100} className=""/>
                <p className="font-bold text-2xl text-center">Guardar</p>
            </a>
        </div>
      </div>
      
    </main>
  );
}