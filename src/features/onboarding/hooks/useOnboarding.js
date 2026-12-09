import { useCallback, useRef, useState } from 'react';
import { ROUTES } from '../../../constants/routes';
import { ONBOARDING_SLIDES } from '../data/slides';

/**
 * Manages onboarding pager state, slide transitions, Skip, Next, and auth navigation.
 */
export function useOnboarding(navigation) {
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalSlides = ONBOARDING_SLIDES.length;

  const scrollToIndex = useCallback(
    index => {
      const clamped = Math.max(0, Math.min(index, totalSlides - 1));
      setCurrentIndex(clamped);
      flatListRef.current?.scrollToIndex({
        index: clamped,
        animated: true,
      });
    },
    [totalSlides],
  );

  const handleNext = useCallback(() => {
    if (currentIndex < totalSlides - 1) {
      scrollToIndex(currentIndex + 1);
    }
  }, [currentIndex, totalSlides, scrollToIndex]);

  const handleSkip = useCallback(() => {
    scrollToIndex(totalSlides - 1);
  }, [totalSlides, scrollToIndex]);

  const handleGetStarted = useCallback(() => {
    navigation.navigate(ROUTES.LOGIN);
  }, [navigation]);

  const handleSignUp = useCallback(() => {
    navigation.navigate(ROUTES.REGISTER);
  }, [navigation]);

  const handleMomentumScrollEnd = useCallback(
    event => {
      const offsetX = event.nativeEvent.contentOffset.x;
      const layoutWidth = event.nativeEvent.layoutMeasurement.width;
      if (layoutWidth > 0) {
        const nextIndex = Math.round(offsetX / layoutWidth);
        if (nextIndex !== currentIndex && nextIndex >= 0 && nextIndex < totalSlides) {
          setCurrentIndex(nextIndex);
        }
      }
    },
    [currentIndex, totalSlides],
  );

  return {
    flatListRef,
    slides: ONBOARDING_SLIDES,
    currentIndex,
    isFinal: Boolean(ONBOARDING_SLIDES[currentIndex]?.isFinal),
    scrollToIndex,
    handleNext,
    handleSkip,
    handleGetStarted,
    handleSignUp,
    handleMomentumScrollEnd,
  };
}

export default useOnboarding;
