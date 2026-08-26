import React from 'react';
import { ALPHABET } from '../../domain/models/AlphabetGame';

interface Props {
  onSelectLetter: (letter: string) => void;
}

export const AlphabetGrid: React.FC<Props> = ({ onSelectLetter }) => {
  // Paleta de colores vibrantes estilo gema/item RPG 16-bit
  const colorPalette = [
    'bg-purple-600 border-purple-900 hover:bg-purple-500 text-purple-100', // Amatista
    'bg-emerald-600 border-emerald-900 hover:bg-emerald-500 text-emerald-100', // Esmeralda
    'bg-sky-600 border-sky-900 hover:bg-sky-500 text-sky-100', // Zafiro
    'bg-red-600 border-red-900 hover:bg-red-500 text-red-100', // Rubí
    'bg-orange-500 border-orange-800 hover:bg-orange-400 text-orange-950', // Ámbar
    'bg-lime-500 border-lime-800 hover:bg-lime-400 text-lime-950', // Peridoto
  ];

  return (
    // Contenedor principal: estilo Caja de Diálogo RPG con borde doble nítido
    <div className="grid grid-cols-7 gap-2 p-3 bg-gray-900 rounded-lg border-4 border-gray-700 shadow-[0_0_0_4px_rgba(0,0,0,1)]">
      {ALPHABET.map((letter, index) => (
        <button
          key={letter}
          onClick={() => onSelectLetter(letter)}
          className={`
            aspect-square flex items-center justify-center
            /* Tipografía Sans-serif limpia y gruesa para la letra (máxima legibilidad) */
            text-3xl font-black font-sans
            /* Efecto Bloque/Botón 16-bit nítido */
            rounded border-b-8 border-r-2 active:border-b-2 active:translate-y-1 
            transition-all duration-75 shadow-lg select-none
            ${colorPalette[index % colorPalette.length]}
          `}
        >
          {letter}
        </button>
      ))}
    </div>
  );
};