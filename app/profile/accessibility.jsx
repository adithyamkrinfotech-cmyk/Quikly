import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AccessibleText from '../../src/features/profile/components/AccessibleText';
import ProfileHeader from '../../src/features/profile/components/ProfileHeader';
import SettingToggle from '../../src/features/profile/components/SettingToggle';
import TextSizePicker from '../../src/features/profile/components/TextSizePicker';
import { useAccessibilitySettings } from '../../src/features/profile/hooks/useAccessibilitySettings';

const AccessibilityScreen = ({ navigation }) => {
  const settings = useAccessibilitySettings();

  const toggleSetting = key => value => settings.setSetting(key, value);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDEEE5" />
      <ProfileHeader
        title="Accessibility"
        onBack={() => navigation?.goBack?.()}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <AccessibleText style={styles.sectionTitle}>
          Text &amp; Display
        </AccessibleText>
        <View style={styles.settingsCard}>
          <View style={styles.textSizeRow}>
            <AccessibleText style={styles.settingTitle}>
              Text Size
            </AccessibleText>
            <TextSizePicker
              value={settings.textSize}
              onChange={value => settings.setSetting('textSize', value)}
            />
          </View>
          <SettingToggle
            title="Use Phone's Text Size"
            description="Follow your device settings instead."
            value={settings.usePhoneTextSize}
            onValueChange={toggleSetting('usePhoneTextSize')}
            minHeight={57}
          />
          <SettingToggle
            title="Read Order Updates Aloud"
            description="Hear when your order is accepted, picked up and arriving."
            value={settings.readOrderUpdatesAloud}
            onValueChange={toggleSetting('readOrderUpdatesAloud')}
            minHeight={61}
          />
          <SettingToggle
            title="Vibrate On Order Updates"
            description="A short vibration for each status change."
            value={settings.vibrateOnOrderUpdates}
            onValueChange={toggleSetting('vibrateOnOrderUpdates')}
            last
            minHeight={57}
          />
        </View>
        <AccessibleText style={styles.integrationNote}>
          Order update announcements and vibration are saved as preferences;
          order notifications are not connected in this build.
        </AccessibleText>

        <AccessibleText style={styles.sectionTitle}>
          Delivery Needs
        </AccessibleText>
        <View style={styles.settingsCard}>
          <SettingToggle
            title="Message Me Instead Of Calling"
            description="Your rider will text or chat rather than call."
            value={settings.messageMeInsteadOfCalling}
            onValueChange={toggleSetting('messageMeInsteadOfCalling')}
            minHeight={61}
          />
          <SettingToggle
            title="Deliver To My Door"
            description="Your rider will deliver at your doorstep."
            value={settings.deliverToMyDoor}
            onValueChange={toggleSetting('deliverToMyDoor')}
            last
            minHeight={57}
          />
        </View>
        <AccessibleText style={styles.integrationNote}>
          Delivery preferences are saved, but are not yet sent to rider or
          checkout services.
        </AccessibleText>

        {settings.error ? (
          <AccessibleText
            accessibilityRole="alert"
            style={styles.error}
          >
            {settings.error}
          </AccessibleText>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};

export default AccessibilityScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDEEE5',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 10,
    paddingTop: 1,
    paddingBottom: 14,
  },
  sectionTitle: {
    marginTop: 7,
    marginBottom: 7,
    fontSize: 11,
    color: '#7D8589',
  },
  settingsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    paddingVertical: 2,
  },
  textSizeRow: {
    minHeight: 69,
    paddingHorizontal: 12,
    paddingVertical: 7,
    justifyContent: 'center',
  },
  settingTitle: {
    fontSize: 11,
    fontWeight: '500',
    color: '#1F1F1F',
  },
  integrationNote: {
    marginTop: 5,
    marginHorizontal: 2,
    fontSize: 9,
    lineHeight: 12,
    color: '#68747B',
  },
  error: {
    marginTop: 10,
    fontSize: 10,
    color: '#B3261E',
  },
});