import React, { useMemo, useState, useEffect } from 'react';
import { WebSpeechAudioService } from '../../infrastructure/audio/WebSpeechAudioService';
import { useAlphabetGame } from '../../useCases/useAlphabetGame';
import { AlphabetGrid } from './AlphabetGrid';
import { ScoreBoard } from './ScoreBoard';

export const AlphabetGameContainer: React.FC = () => {
  const audioService = useMemo(() => new WebSpeechAudioService(), []);
  const { score, selectLetter, repeatAudio } = useAlphabetGame(audioService);

  // Estados del temporizador
  const INITIAL_TIME = 60; // 60 segundos
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
  const [isGameOver, setIsGameOver] = useState(false);

  // Lógica de la cuenta regresiva
  useEffect(() => {
    if (timeLeft > 0 && !isGameOver) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      setIsGameOver(true);
    }
  }, [timeLeft, isGameOver]);

  // Si completa todas las letras (26/26), termina el juego
  useEffect(() => {
    if (score === 26) {
      setIsGameOver(true);
    }
  }, [score]);

  const handleRestart = () => {
    setTimeLeft(INITIAL_TIME);
    setIsGameOver(false);
    window.location.reload(); // Reinicia el tablero y el estado
  };

  return (
    <div className="relative w-full max-w-2xl bg-gray-900 p-5 rounded-2xl border-8 border-gray-950 shadow-[0_10px_0_0_rgba(0,0,0,0.5),0_0_0_8px_rgba(55,65,81,1)]">
      
      {/* LOGO E ENCABEZADO */}
      <div className="flex flex-col items-center mb-4">
        <img 
          src="./logo.png" 
          alt="English Quest Logo" 
          className="w-48 h-auto mb-2 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]"
        />
        <h1 className="font-pixel text-center text-3xl font-bold text-gray-100 tracking-tight drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
          <span className="text-emerald-400">ENGLISH</span> QUEST: <span className="text-yellow-400">LETTERS</span>
        </h1>
      </div>

      {/* RELOJ TEMPORIZADOR */}
      <div className="flex justify-between items-center mb-4 px-2 font-pixel">
        <div className="bg-gray-950 border-2 border-gray-700 px-4 py-2 rounded-lg">
          <span className="text-xs text-red-400 block tracking-wider">TIME</span>
          <span className={`text-xl font-bold ${timeLeft <= 10 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
            {timeLeft}s
          </span>
        </div>
      </div>

      {/* TABLERO DE JUEGO (Se deshabilita cuando termina el tiempo) */}
      <div className={isGameOver ? 'pointer-events-none opacity-30 select-none' : ''}>
        <AlphabetGrid onSelectLetter={selectLetter} />
        <ScoreBoard score={score} totalLetters={26} onRepeat={repeatAudio} />
      </div>
      
      {/* PIE DE PÁGINA */}
      <div className="text-center mt-5 font-pixel text-xs text-gray-700 tracking-widest">
        LVL 1 - THE BEGINNING
      </div>

      {/* OVERLAY DE GAME OVER / PANTALLA FINAL */}
      {isGameOver && (
        <div className="absolute inset-0 bg-gray-950/90 rounded-xl flex flex-col items-center justify-center p-6 text-center z-20 backdrop-blur-sm">
          <h2 className="font-pixel text-4xl font-extrabold text-red-500 mb-2 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
            {score === 26 ? 'QUEST COMPLETED!' : "TIME'S UP!"}
          </h2>
          <p className="font-pixel text-xl text-gray-300 mb-6">
            FINAL SCORE: <span className="text-yellow-400 font-bold">{score} / 26</span>
          </p>
          <button
            onClick={handleRestart}
            className="font-pixel px-6 py-3 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-gray-950 font-bold rounded-lg border-b-4 border-emerald-800 transition-all transform hover:scale-105"
          >
            PLAY AGAIN 🔄
          </button>
        </div>
      )}
    </div>
  );
};