import { useCallback, useEffect, useState } from 'react';

export function useAudioAvailability(audioPath: string) {
  const [audioAvailable, setAudioAvailable] = useState<boolean>(false);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);

  const resolvedPath = `${import.meta.env.BASE_URL}${audioPath.replace(/^\/+/, '')}`;

  useEffect(() => {
    let active = true;
    setAudioAvailable(false);
    setAudioPlaying(false);

    if (typeof fetch !== 'function') {
      return;
    }

    fetch(resolvedPath, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers?.get('content-type') || '';
        if (active) {
          setAudioAvailable(res.ok && contentType.includes('audio'));
        }
      })
      .catch(() => {
        if (active) setAudioAvailable(false);
      });

    return () => {
      active = false;
    };
  }, [resolvedPath]);

  const playAudio = useCallback(() => {
    if (!audioAvailable || typeof Audio === 'undefined') return;
    const audio = new Audio(resolvedPath);
    setAudioPlaying(true);
    audio.onended = () => setAudioPlaying(false);
    audio.onerror = () => {
      setAudioPlaying(false);
      setAudioAvailable(false);
    };
    audio.play().catch(() => {
      setAudioPlaying(false);
      setAudioAvailable(false);
    });
  }, [audioAvailable, resolvedPath]);

  return { audioAvailable, audioPlaying, playAudio };
}
