import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';

export function useEnter(deps: unknown[] = [], duration = 1100, delay = 60) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    v.setValue(0);
    const t = setTimeout(() => {
      Animated.timing(v, {
        toValue: 1,
        duration,
        easing: Easing.bezier(0.2, 0.8, 0.2, 1),
        useNativeDriver: false,
      }).start();
    }, delay);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return v;
}
