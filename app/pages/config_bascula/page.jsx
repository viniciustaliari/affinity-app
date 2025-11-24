"use client";
import { useState } from "react";
import Switch from "./switch";

export default function ConfigurarBascula() {
  const [s1, setS1] = useState(false);
  const [s2, setS2] = useState(false);
  const [s3, setS3] = useState(false);

  return (
    <main className="px-3">
      <div className="bg-linear-to-t from-sky-500 to-blue-500 p-3 rounded-2xl grid grid-rows-8 grid-cols-7 gap-5 h-[80vh]">
        <h3 className="col-span-7 flex items-center justify-center font-bold text-xl text-white">
          Configurar Báscula
        </h3>

        {/* SWITCH 1 */}
        <div className="col-span-3 row-span-2 col-start-2 flex flex-col gap-6 items-center justify-center font-bold text-xl">
          <div className="bg-white px-20 py-3 rounded-xl">RRSS</div>
          <Switch checked={s1} onChange={(e) => setS1(e.target.checked)} />
        </div>

        {/* SWITCH 2 */}
        <div className="col-span-3 row-span-2 col-start-2 flex flex-col gap-6 items-center justify-center font-bold text-xl">
          <div className="bg-white px-20 py-3 rounded-xl">SCROLL</div>
          <Switch checked={s2} onChange={(e) => setS2(e.target.checked)} />
        </div>

        {/* SWITCH 3 */}
        <div className="col-span-3 row-span-2 col-start-2 flex flex-col gap-6 items-center justify-center font-bold text-xl">
          <div className="bg-white px-20 py-3 rounded-xl">TIEMPO</div>
          <Switch checked={s3} onChange={(e) => setS3(e.target.checked)} />
        </div>
        <div className="col-span-2 row-span-6 row-start-2 col-start-5 flex flex-col gap-6 items-center">
            <h3 className="flex items-center justify-center font-bold text-xl text-white">
            Preview
            </h3>
            <div className="bg-gray-700 h-full w-3/4">

            </div>
        </div>
      </div>
    </main>
  );
}
