import * as Speech from 'expo-speech';
import { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';

export default function ItemCard({ item, type }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Render logic configuration
  const isColorSwatch = type === 'color' || (item.hex && !item.icon && !item.title);
  const isWhite = item.hex === '#FFFFFF';
  const cardBgColor = isColorSwatch ? item.hex : item.bg_color;

  const playSound = () => {
    Speech.stop();
    // Default to title, fallback to label if any older data structure exists
    const spokenText = item.title || item.label; 
    
    if (spokenText) {
      Speech.speak(spokenText, {
        language: 'en-US',
        pitch: 1.1,
        rate: 0.85,
      });
    }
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

  const renderContent = () => {
    if (isColorSwatch) {
      return null; // Color swatches are just solid blocks 
    }
    
    if (item.icon) {
      return <Text style={styles.icon}>{item.icon}</Text>;
    }
    
    if (item.title || item.label) {
      return <Text style={styles.text}>{item.title || item.label}</Text>;
    }

    return null;
  };

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={playSound}
      style={styles.cardWrapper}
    >
      <Animated.View 
        style={[
          styles.card, 
          { 
            backgroundColor: cardBgColor, 
            transform: [{ scale: scaleAnim }],
            // Circular styling for color swatches, standard radius for text/icons
            borderRadius: isColorSwatch ? '50%' : 16,
            // Border logic specifically for white color swatches
            borderWidth: isColorSwatch && isWhite ? 1 : 0,
            borderColor: '#E5E5EA'
          }
        ]}
      >
        {renderContent()}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    flex: 1,
    margin: 8,
    aspectRatio: 1,
  },
  card: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 4,
  },
  text: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#333',
  },
  icon: {
    fontSize: 56,
  },
});
