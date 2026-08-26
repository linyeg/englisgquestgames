export interface AudioService {
  speak(text: string, lang?: string): void;
}