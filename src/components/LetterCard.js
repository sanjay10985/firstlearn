// src/components/LetterCard.js

import * as Speech from 'expo-speech';
import { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';

export default function LetterCard({ item }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const playSound = () => {
    Speech.stop(); // Stop any currently playing audio
    Speech.speak(item.label, {
      language: 'en-US',
      pitch: 1.1,
      rate: 0.85, // Slower rate for kids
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
        <Text style={styles.letter}>{item.label}</Text>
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
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  letter: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#333',
  },
});
