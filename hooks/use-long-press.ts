'use client';

import { useCallback, useRef } from 'react';

export function useLongPress(
  onLongPress: (e: React.MouseEvent | React.TouchEvent) => void,
  onClick?: (e: React.MouseEvent | React.TouchEvent) => void,
  ms: number = 500
) {
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isLongPress = useRef(false);

  const start = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      isLongPress.current = false;
      timerRef.current = setTimeout(() => {
        isLongPress.current = true;
        onLongPress(e);
      }, ms);
    },
    [onLongPress, ms]
  );

  const clear = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  }, []);

  const stop = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      clear();
      if (!isLongPress.current && onClick) {
        onClick(e);
      }
    },
    [clear, onClick]
  );

  return {
    onMouseDown: start,
    onMouseUp: stop,
    onMouseLeave: clear,
    onTouchStart: start,
    onTouchEnd: stop,
    onContextMenu: (e: React.MouseEvent) => {
      if (isLongPress.current) {
        e.preventDefault();
      }
    }
  };
}
