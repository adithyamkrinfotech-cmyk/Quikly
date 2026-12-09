import { useNavigation } from '@react-navigation/native';
import React, { useCallback } from 'react';
import {
  FlatList,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { Screen } from '../../src/components/layout/Screen';
import { BottomPanel } from '../../src/features/onboarding/components/BottomPanel';
import { OnboardingSlide } from '../../src/features/onboarding/components/OnboardingSlide';
import { useOnboarding } from '../../src/features/onboarding/hooks/useOnboarding';
import { colors } from '../../src/theme/colors';

/**
 * Onboarding flow covering Track in Real Time, Delicious Food, and Get Started screens.
 */
export default function OnboardingScreen() {
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const {
    flatListRef,
    slides,
    currentIndex,
    isFinal,
    scrollToIndex,
    handleNext,
    handleSkip,
    handleGetStarted,
    handleSignUp,
    handleMomentumScrollEnd,
  } = useOnboarding(navigation);

  const renderItem = useCallback(
    ({ item }) => (
      <OnboardingSlide
        slide={item}
        bottomPanelOffset={item.isFinal ? 132 : 84}
      />
    ),
    [],
  );

  const getItemLayout = useCallback(
    (_, index) => ({
      length: width,
      offset: width * index,
      index,
    }),
    [width],
  );

  return (
    <Screen
      backgroundColor={colors.lightBlue}
      statusBarColor={colors.lightBlue}
      barStyle="dark-content"
      useSafeArea={false}
    >
      <View style={styles.container}>
        <FlatList
          ref={flatListRef}
          data={slides}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          horizontal
          pagingEnabled
          bounces={false}
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          getItemLayout={getItemLayout}
          extraData={width}
        />

        <BottomPanel
          currentIndex={currentIndex}
          isFinal={isFinal}
          onSkip={handleSkip}
          onNext={handleNext}
          onSelectDot={scrollToIndex}
          onGetStarted={handleGetStarted}
          onSignUp={handleSignUp}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightBlue,
  },
});
