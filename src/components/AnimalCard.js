// src/components/AnimalCard.js

import * as Speech from 'expo-speech';
import { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';

export default function AnimalCard({ item }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const playSound = () => {
    Speech.stop();
    Speech.speak(item.label, {
      language: 'en-US',
      pitch: 1.1,
      rate: 0.85,
    });
  };

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const handlePress = () => {
    playSound();
  };

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      style={styles.cardWrapper}
    >
      <Animated.View style={[styles.card, { backgroundColor: item.bgColor, transform: [{ scale: scaleAnim }] }]}>
        <Text style={styles.icon}>{item.icon}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    flex: 1,
    margin: 8,
    aspectRatio: 1, // Keep cards square
  },
  card: {
    flex: 1,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    // Soft shadow styling
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 4,
  },
  icon: {
    fontSize: 56, // Large emoji size
  },
});
