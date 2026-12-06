import { useEffect, useRef, useState } from 'react';

const TOAST_DURATION = 2500;

export const useToast = () => {
  const [message, setMessage] = useState<string>();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const show = (next: string) => {
    clearTimeout(timer.current);
    setMessage(next);
    timer.current = setTimeout(() => setMessage(undefined), TOAST_DURATION);
  };

  const hide = () => {
    clearTimeout(timer.current);
    setMessage(undefined);
  };

  return { message, show, hide };
};
