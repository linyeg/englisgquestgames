import React, { useMemo } from 'react';
import { WebSpeechAudioService } from '../../infrastructure/audio/WebSpeechAudioService';
import { useAlphabetGame } from '../../useCases/useAlphabetGame';
import { AlphabetGrid } from './AlphabetGrid';
import { ScoreBoard } from './ScoreBoard';

export const AlphabetGameContainer: React.FC = () => {
  const audioService = useMemo(() => new WebSpeechAudioService(), []);
  const { score, selectLetter, repeatAudio } = useAlphabetGame(audioService);

  return (
    // Contenedor Principal: El "Marco" de la interfaz RPG (estilo arcade/madera oscura)
    <div className="w-full max-w-2xl bg-gray-900 p-5 rounded-2xl border-8 border-gray-950 shadow-[0_10px_0_0_rgba(0,0,0,0.5),0_0_0_8px_rgba(55,65,81,1)]">
      
      {/* TÍTULO DEL JUEGO (Opcional, pero recomendado para usar la fuente Pixel) */}
      <h1 className="font-pixel text-center text-4xl font-bold text-gray-100 tracking-tight mb-5 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
        <span className="text-emerald-400">ENGLISH</span> QUEST: <span className="text-yellow-400">LETTERS</span>
      </h1>

      <AlphabetGrid onSelectLetter={selectLetter} />
      <ScoreBoard score={score} totalLetters={26} onRepeat={repeatAudio} />
      
      {/* Pequeña decoración RPG de pie de página (Opcional) */}
      <div className="text-center mt-5 font-pixel text-xs text-gray-700 tracking-widest">
        LVL 1 - THE BEGINNING
      </div>
    </div>
  );
};