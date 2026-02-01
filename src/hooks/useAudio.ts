import { useState, useCallback, useEffect } from 'react';
import { useStore } from '../store/useStore';

export function useAudio() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const voiceSpeed = useStore((state) => state.settings.voiceSpeed);

  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const getGermanVoice = useCallback(() => {
    const germanVoices = voices.filter(
      (voice) => voice.lang.startsWith('de')
    );
    return germanVoices[0] || null;
  }, [voices]);

  const speak = useCallback(
    (text: string) => {
      if (!window.speechSynthesis) {
        console.warn('Speech synthesis not supported');
        return;
      }

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = voiceSpeed;

      const germanVoice = getGermanVoice();
      if (germanVoice) {
        utterance.voice = germanVoice;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [voiceSpeed, getGermanVoice]
  );

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  return {
    speak,
    stop,
    isSpeaking,
    voices,
    germanVoice: getGermanVoice(),
  };
}
