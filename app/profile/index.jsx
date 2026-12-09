import React from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MenuRow from '../../src/features/profile/components/MenuRow';
import ProfileHeader from '../../src/features/profile/components/ProfileHeader';

const MENU_ITEMS = [
  { icon: '♙', title: 'Personal Information', route: 'PersonalInformation' },
  { icon: '◇', title: 'Rewards Hub', route: 'Rewards' },
  { icon: '♡', title: 'Favourites', route: 'Favourites' },
  { icon: '▱', title: 'Wallet & Credit History', route: 'Wallet' },
  { icon: '✣', title: 'Loyalty', route: 'Loyalty' },
  { icon: '♧', title: 'Referral Program', route: 'Referral' },
  { icon: '⌖', title: 'Saved Address', route: 'SavedAddresses' },
  {
    icon: '♧',
    title: 'Notification Settings',
    route: 'NotificationSettings',
  },
  { icon: '▣', title: 'Order History', route: 'Orders' },
  { icon: '⬡', title: 'Privacy & Security', route: 'PrivacySecurity' },
  { icon: '⚙', title: 'Accessibility Settings', route: 'Accessibility' },
];

const AVAILABLE_ROUTES = new Set([
  'Rewards',
  'Wallet',
  'Loyalty',
  'Accessibility',
  'SavedAddresses',
  'NotificationSettings',
  'PrivacySecurity',
]);

const ProfileScreen = ({ navigation }) => {
  const openRoute = route => {
    if (AVAILABLE_ROUTES.has(route)) {
      navigation.navigate(route);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDEEE5" />
      <ProfileHeader title="Profile" onBack={() => navigation?.goBack?.()} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <View style={styles.avatarHead} />
            <View style={styles.avatarShoulders} />
          </View>
          <View style={styles.profileDetails}>
            <Text style={styles.profileName}>User Name</Text>
            <Text style={styles.profilePhone}>—</Text>
          </View>
        </View>

        <View style={styles.menuCard}>
          {MENU_ITEMS.map((item, index) => {
            const available = AVAILABLE_ROUTES.has(item.route);
            return (
              <MenuRow
                key={item.title}
                icon={item.icon}
                title={item.title}
                onPress={() => openRoute(item.route)}
                disabled={!available}
                last={index === MENU_ITEMS.length - 1}
              />
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          disabled
          style={styles.signOutButton}
          accessibilityRole="button"
          accessibilityState={{ disabled: true }}
          accessibilityLabel="Sign out is unavailable because authentication is not connected"
        >
          <Text style={styles.signOutIcon}>⇥</Text>
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDEEE5',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  profileCard: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    paddingHorizontal: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#F1E8E2',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#E5E8E9',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginRight: 10,
  },
  avatarHead: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#899398',
    marginBottom: 2,
  },
  avatarShoulders: {
    width: 28,
    height: 15,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    backgroundColor: '#899398',
  },
  profileDetails: {
    flex: 1,
  },
  profileName: {
    fontSize: 11,
    fontWeight: '500',
    color: '#1F1F1F',
  },
  profilePhone: {
    marginTop: 3,
    fontSize: 10,
    color: '#52606A',
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: '#F1E8E2',
  },
  footer: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 8,
    backgroundColor: '#FDEEE5',
  },
  signOutButton: {
    minHeight: 40,
    borderRadius: 7,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF5846',
  },
  signOutIcon: {
    fontSize: 16,
    color: '#FFFFFF',
    marginRight: 7,
  },
  signOutText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});