import { useEffect, useEffectEvent } from 'react';

export const useSecretCode = (code: string, onMatch: () => void) => {
  const handleMatch = useEffectEvent(onMatch);

  useEffect(() => {
    let typed = '';

    const handleKeyDown = ({ key }: KeyboardEvent) => {
      if (key.length !== 1) return;

      typed = (typed + key).slice(-code.length);

      if (typed === code) {
        typed = '';
        handleMatch();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [code]);
};
