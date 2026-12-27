import { useEffect, useState } from 'react';

export const useIntro = () => {
  const [isIntroPlaying, setIsIntroPlaying] = useState(true);
  const endIntro = () => setIsIntroPlaying(false);
  const replayIntro = () => setIsIntroPlaying(true);

  useEffect(() => {
    if (!isIntroPlaying) return;

    const skipIntro = () => setIsIntroPlaying(false);

    window.addEventListener('click', skipIntro, { capture: true });
    window.addEventListener('keydown', skipIntro, { capture: true });

    return () => {
      window.removeEventListener('click', skipIntro, { capture: true });
      window.removeEventListener('keydown', skipIntro, { capture: true });
    };
  }, [isIntroPlaying]);

  return { endIntro, isIntroPlaying, replayIntro };
};
