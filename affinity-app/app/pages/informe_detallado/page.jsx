
export default function InformeDetallado() {
  return (
    <main className="px-3">
      <div className="bg-linear-to-t from-sky-500 to-blue-500 p-3 rounded-2xl grid grid-cols-4 grid-cols-7 gap-5 h-[80vh]">
        <h3 className="col-span-7 flex items-center justify-center font-bold text-xl text-white">INFORME BLOOD PRESSURE</h3>
        <div className="col-span-3 bg-white rounded-2xl p-3">
          <h3 className="col-span-3 flex items-center justify-left font-bold text-2xl ps-10">TOTAL GENERADO HOY</h3>
          <p className="font-bold text-5xl pt-2 text-center">122,25€</p>
        </div>
        <div className="col-span-4 bg-white rounded-2xl p-3">
          <h3 className="col-span-3 flex items-center justify-left font-bold text-2xl ps-10">PROGRAMA PUBLICITÁRIO ACTIVO</h3>
          <p className="font-bold text-5xl pt-2 text-center">PROGRAMA_2</p>
        </div>
        <div className="col-span-3 bg-white rounded-2xl p-3">
          <h3 className="col-span-3 flex items-center justify-left font-bold text-2xl ps-10">Total generado este mes</h3>
          <p className="font-bold text-5xl pt-2 text-center">122,25€</p>
        </div>
        <div className="col-span-4 row-span-2 bg-white rounded-2xl p-3">
          <h3 className="col-span-3 flex items-center justify-left font-bold text-2xl ps-10">Comparación con el mes anterior</h3>
          <p className="font-bold text-5xl pt-2 text-center">[chart]</p>
        </div>
        <div className="col-span-3 bg-white rounded-2xl p-3">
          <h3 className="col-span-3 flex items-center justify-left font-bold text-2xl ps-10">chart</h3>
          <p className="font-bold text-5xl pt-2 text-center">[chart]</p>
        </div>
      </div>
      
    </main>
  );
}