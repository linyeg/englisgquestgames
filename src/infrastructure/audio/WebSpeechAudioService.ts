import { AudioService } from '../../domain/ports/AudioService';

export class WebSpeechAudioService implements AudioService {
  speak(text: string, lang: string = 'en-US'): void {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Detener audios anteriores
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  }
}