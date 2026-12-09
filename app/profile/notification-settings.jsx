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

const ICON_COLOR = '#003B66';

const IconStroke = ({ x1, y1, x2, y2 }) => {
  const width = Math.hypot(x2 - x1, y2 - y1);
  const angle = `${(Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI}deg`;

  return (
    <View
      style={[
        styles.iconStroke,
        {
          left: (x1 + x2 - width) / 2,
          top: (y1 + y2 - 1.6) / 2,
          width,
          transform: [{ rotate: angle }],
        },
      ]}
    />
  );
};

const NotificationIcon = ({ type }) => {
  if (type === 'tag') {
    return (
      <View style={styles.drawnIcon}>
        <IconStroke x1={3} y1={1.5} x2={10} y2={1.5} />
        <IconStroke x1={10} y1={1.5} x2={17} y2={8.5} />
        <IconStroke x1={17} y1={8.5} x2={9} y2={16.5} />
        <IconStroke x1={9} y1={16.5} x2={2} y2={9.5} />
        <IconStroke x1={2} y1={9.5} x2={2} y2={2.5} />
        <IconStroke x1={2} y1={2.5} x2={3} y2={1.5} />
        <View style={styles.tagHole} />
      </View>
    );
  }

  if (type === 'megaphone') {
    return (
      <View style={styles.drawnIcon}>
        <IconStroke x1={2} y1={7} x2={6} y2={7} />
        <IconStroke x1={6} y1={7} x2={14} y2={3} />
        <IconStroke x1={14} y1={3} x2={14} y2={15} />
        <IconStroke x1={14} y1={15} x2={6} y2={11} />
        <IconStroke x1={6} y1={11} x2={2} y2={11} />
        <IconStroke x1={2} y1={11} x2={2} y2={7} />
        <IconStroke x1={5} y1={11} x2={7} y2={16} />
        <IconStroke x1={7} y1={16} x2={9} y2={15} />
        <IconStroke x1={16} y1={6} x2={18} y2={4} />
        <IconStroke x1={16} y1={9} x2={19} y2={9} />
        <IconStroke x1={16} y1={12} x2={18} y2={14} />
      </View>
    );
  }

  return (
    <View style={styles.drawnIcon}>
      <View style={styles.transactionRing} />
      <View style={styles.transactionGapTop} />
      <View style={styles.transactionGapBottom} />
      <IconStroke x1={13} y1={2} x2={17} y2={2} />
      <IconStroke x1={17} y1={2} x2={17} y2={6} />
      <IconStroke x1={3} y1={16} x2={7} y2={16} />
      <IconStroke x1={3} y1={12} x2={3} y2={16} />
      <Text style={styles.transactionMark}>$</Text>
    </View>
  );
};

const NotificationSettingsScreen = ({ navigation }) => {
  const settings = useSettings();
  const rows = [
    {
      key: 'pushNotifications',
      title: 'Push Notifications',
      description:
        'Enable this feature to receive offers on food, meeting rooms etc on your device.',
      icon: 'tag',
    },
    {
      key: 'promotionalNotifications',
      title: 'Promotional Notifications',
      description:
        'Enable this feature to receive offers on food, meeting rooms etc on your device.',
      icon: 'megaphone',
    },
    {
      key: 'transactionalNotifications',
      title: 'Transactional Notifications',
      description:
        'Enable this feature to receive updates on payments and bookings on your device.',
      icon: 'transaction',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDEEE5" />
      <ProfileHeader
        title="Notifications"
        onBack={() => navigation?.goBack?.()}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          {rows.map((row, index) => (
            <SettingToggle
              key={row.key}
              icon={<NotificationIcon type={row.icon} />}
              title={row.title}
              description={row.description}
              value={settings[row.key]}
              onValueChange={value => settings.setSetting(row.key, value)}
              last={index === rows.length - 1}
              minHeight={80}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationSettingsScreen;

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
    paddingTop: 6,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    paddingVertical: 0,
  },
  drawnIcon: {
    width: 20,
    height: 20,
    position: 'relative',
  },
  tagHole: {
    position: 'absolute',
    left: 3.5,
    top: 3,
    width: 3,
    height: 3,
    borderWidth: 1.3,
    borderColor: ICON_COLOR,
    borderRadius: 1.5,
  },
  iconStroke: {
    position: 'absolute',
    height: 1.6,
    borderRadius: 0.8,
    backgroundColor: ICON_COLOR,
  },
  transactionRing: {
    position: 'absolute',
    left: 1,
    top: 2,
    width: 16,
    height: 16,
    borderWidth: 1.6,
    borderColor: ICON_COLOR,
    borderRadius: 8,
  },
  transactionGapTop: {
    position: 'absolute',
    left: 12,
    top: 0,
    width: 6,
    height: 5,
    backgroundColor: '#FFFFFF',
  },
  transactionGapBottom: {
    position: 'absolute',
    left: 0,
    top: 14,
    width: 5,
    height: 5,
    backgroundColor: '#FFFFFF',
  },
  transactionMark: {
    position: 'absolute',
    left: 5,
    top: 3,
    fontSize: 10,
    lineHeight: 13,
    color: ICON_COLOR,
    fontWeight: '600',
  },
});