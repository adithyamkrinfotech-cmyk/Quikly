import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SettingToggle from '../../src/features/profile/components/SettingToggle';
import ProfileHeader from '../../src/features/profile/components/ProfileHeader';
import { useSettings } from '../../src/store/settingsStore';

const PRIVACY_SETTINGS = [
  {
    key: 'maskedPhoneNumber',
    title: 'Masked Phone Number',
    description:
      'Riders and restaurants reach you through a private number. Your real number is never shared.',
  },
  {
    key: 'shareLiveLocationWithRider',
    title: 'Share Live Location With Rider',
    description: 'Only during an active delivery, to help your rider find you.',
  },
  {
    key: 'personalisedRecommendations',
    title: 'Personalised Recommendations',
    description: 'Use your order history to suggest dishes and restaurants.',
  },
  {
    key: 'shareUsageData',
    title: 'Share Usage Data',
    description:
      'Anonymous app usage that helps us fix bugs and improve the app.',
  },
];

const SECURITY_SETTINGS = [
  {
    key: 'appLock',
    title: 'App Lock',
    description: 'Use fingerprint or face unlock to open the app.',
  },
  {
    key: 'confirmPaymentsWithBiometrics',
    title: 'Confirm Payments With Fingerprint Or Face',
    description: 'Ask before paying with a saved card or wallet balance.',
  },
];

const PrivacySecurityScreen = ({ navigation }) => {
  const settings = useSettings();

  const renderSetting = (setting, index, list) => (
    <SettingToggle
      key={setting.key}
      title={setting.title}
      description={setting.description}
      value={settings[setting.key]}
      onValueChange={value => settings.setSetting(setting.key, value)}
      last={index === list.length - 1}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDEEE5" />
      <ProfileHeader
        title="Privacy & Security"
        onBack={() => navigation?.goBack?.()}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.informationCard}>
          <View style={styles.shield}>
            <Text style={styles.shieldCheck}>✓</Text>
          </View>
          <Text style={styles.informationText}>
            Your location finds restaurants near you and gets your order to the
            door. Your rider sees your delivery address and first name only for
            the order they're carrying.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Privacy</Text>
        <View style={styles.settingsCard}>
          {PRIVACY_SETTINGS.map((setting, index, list) =>
            renderSetting(setting, index, list),
          )}
        </View>

        <Text style={styles.sectionTitle}>Security</Text>
        <View style={styles.settingsCard}>
          {SECURITY_SETTINGS.map((setting, index, list) =>
            renderSetting(setting, index, list),
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PrivacySecurityScreen;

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
    paddingTop: 5,
    paddingBottom: 14,
  },
  informationCard: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#F4A27E',
    backgroundColor: '#F9E8DF',
  },
  shield: {
    width: 25,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
    backgroundColor: '#F6C84B',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 13,
    borderBottomRightRadius: 13,
  },
  shieldCheck: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  informationText: {
    flex: 1,
    fontSize: 10,
    lineHeight: 14,
    color: '#303030',
  },
  sectionTitle: {
    marginTop: 12,
    marginBottom: 7,
    fontSize: 11,
    color: '#7D8589',
  },
  settingsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    paddingVertical: 2,
  },
});