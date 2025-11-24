"use client";
import { ChangeEvent } from "react";

interface SwitchProps {
  checked: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export default function Switch({ checked, onChange }: SwitchProps) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        className="sr-only peer"
        checked={checked}
        onChange={onChange}
      />

      {/* Fondo del switch: más ancho */}
      <div
        className="
          w-16 h-7 bg-gray-300 rounded-full transition-colors duration-300
          peer-checked:bg-green-400
        "
      />

      {/* Knob: posición inicial igual, pero desplazamiento mayor */}
      <div
        className="
          absolute left-0.5 top-0.5 h-6 w-6 bg-white rounded-full shadow
          transition-transform duration-300
          peer-checked:translate-x-8
        "
      />
    </label>
  );
}
