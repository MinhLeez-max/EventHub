import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ScreenLayout from './ScreenLayout';

const pages = {
  messages: {
    title: 'Messages',
    sections: [{ title: 'No messages yet' }],
  },
  contact: {
    title: 'Contact Us',
    sections: [{ title: 'Support', text: 'A support contact is not available in this demo.' }],
  },
  settings: {
    title: 'Settings',
    sections: [{ title: 'Account' }],
  },
  help: {
    title: 'Help & FAQs',
    sections: [
      { title: 'How do I find events?', text: 'Open Events or choose a category on the Explore screen.' },
      { title: 'How do I save an event?', text: 'Open its details and tap the bookmark icon. Your saved events appear under Bookmark during this session.' },
      { title: 'How do I sign out?', text: 'Tap Sign Out in the menu or on your profile.' },
    ],
  },
  upgrade: {
    title: 'Upgrade Pro',
    sections: [{ title: 'Pro plans', text: 'Purchases are unavailable in this demo.' }],
  },
};

export default function MenuInfoScreen({ page, onBack, onProfilePress }) {
  const { title, sections } = pages[page];

  return (
    <ScreenLayout title={title} onBack={onBack}>
      {sections.map((section) => (
        <View key={section.title} style={styles.card}>
          <Text style={styles.title}>{section.title}</Text>
          {section.text ? <Text style={styles.text}>{section.text}</Text> : null}
          {page === 'settings' && (
            <TouchableOpacity accessibilityRole="button" onPress={onProfilePress} style={styles.action}>
              <Text style={styles.actionText}>View profile</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, gap: 8, borderRadius: 14, backgroundColor: '#FFFFFF' },
  title: { fontSize: 16, fontWeight: '700', color: '#120D26' },
  text: { color: '#747688', lineHeight: 21 },
  action: { alignSelf: 'flex-start', paddingVertical: 8 },
  actionText: { color: '#4A43EC', fontWeight: '600' },
});
