import React from 'react';
import { View, Text } from 'react-native';

const AboutScreen = () => (
  <View style={{ flex: 1, padding: 16 }}>
    <Text style={{ fontSize: 18 }}>Aplikacja SocialFeed</Text>
    <Text>Projekt demonstracyjny pobierający dane z JSONPlaceholder.</Text>
  </View>
);

export default AboutScreen;
