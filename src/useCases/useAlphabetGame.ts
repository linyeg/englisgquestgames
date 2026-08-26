import { useState, useEffect, useCallback } from 'react';
import { ALPHABET, GameState } from '../domain/models/AlphabetGame';
import { AudioService } from '../domain/ports/AudioService';

export function useAlphabetGame(audioService: AudioService) {
  const [gameState, setGameState] = useState<GameState>({
    targetLetter: '',
    score: 0,
    totalAttempts: 0,
  });

  const playLetterAudio = useCallback((letter: string) => {
    if (letter) {
      audioService.speak(letter, 'en-US');
    }
  }, [audioService]);

  const nextTurn = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * ALPHABET.length);
    const newTarget = ALPHABET[randomIndex];
    
    setGameState(prev => ({ ...prev, targetLetter: newTarget }));
    playLetterAudio(newTarget);
  }, [playLetterAudio]);

  useEffect(() => {
    nextTurn();
  }, [nextTurn]);

  const selectLetter = (selectedLetter: string) => {
    const isCorrect = selectedLetter === gameState.targetLetter;

    if (isCorrect) {
      setGameState(prev => ({
        ...prev,
        score: prev.score + 1,
        totalAttempts: prev.totalAttempts + 1,
      }));
      setTimeout(() => nextTurn(), 400);
    } else {
      audioService.speak("Try again", 'en-US');
      setGameState(prev => ({
        ...prev,
        totalAttempts: prev.totalAttempts + 1,
      }));
    }
  };

  const repeatAudio = () => {
    playLetterAudio(gameState.targetLetter);
  };

  return {
    targetLetter: gameState.targetLetter,
    score: gameState.score,
    selectLetter,
    repeatAudio,
  };
}