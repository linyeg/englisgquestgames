import React from 'react';

interface Props {
  score: number;
  totalLetters: number;
  onRepeat: () => void;
}

export const ScoreBoard: React.FC<Props> = ({ score, totalLetters, onRepeat }) => {
  return (
    // Panel inferior: Caja de texto RPG oscura y nítida
    <div className="flex flex-col sm:flex-row justify-between items-center w-full mt-5 gap-4 bg-black p-4 rounded-lg border-4 border-gray-700 shadow-inner">
      <div className="flex flex-col items-center sm:items-start bg-gray-900 p-3 rounded border-2 border-gray-800 w-full sm:w-auto">
        {/* TIPOGRAFÍA PRINCIPAL (PIXELADA) para el título */}
        <span className="font-pixel text-yellow-400 font-bold tracking-wider text-xl mb-1">
          SCORE
        </span>
        {/* Tipografía Sans-serif (Humanista/Limpia) para el valor numérico */}
        <span className="font-sans text-gray-100 text-3xl font-extrabold tabular-nums">
          {score} <span className="text-gray-500 text-2xl">/ {totalLetters}</span>
        </span>
      </div>

      <button
        onClick={onRepeat}
        className="
          flex items-center gap-3 w-full sm:w-auto justify-center
          /* Estilo Botón Gema RPG dorado */
          bg-amber-500 hover:bg-amber-400 text-amber-950 
          font-bold text-xl px-8 py-4 rounded-xl 
          border-b-8 border-r-2 border-amber-800
          active:border-b-2 active:translate-y-1 transition-all shadow-lg select-none
        "
      >
        {/* Texto del botón en Sans-serif para legibilidad rápida */}
        <span className="font-sans font-black">REPEAT</span>
        {/* Icono (emoji por ahora, idealmente un icono pixel art) */}
        <span className="text-3xl image-rendering-pixelated">👂</span>
      </button>
    </div>
  );
};