import { useRef } from "react";

const useThrottle = (fun, delay) => {
  const timerRef = useRef(null);
  return (...args) => {
    if (!timerRef.current) {
      fun(...args);
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
      }, delay);
    }
  };
};

export default useThrottle;
