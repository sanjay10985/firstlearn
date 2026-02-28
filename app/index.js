import { router } from 'expo-router';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import CategoryCard from '../src/components/CategoryCard';

const CATEGORIES = [
  { id: '1', title: 'Alphabets', icon: 'text', color: '#FF9AA2' },
  { id: '2', title: 'Animals', icon: 'paw', color: '#FFB7B2' },
  { id: '3', title: 'Numbers', icon: 'calculator', color: '#E2F0CB' },
  { id: '4', title: 'Colors', icon: 'color-palette', color: '#B5EAD7' },
];

export default function CategoryScreen() {
  const handleCategoryPress = (category) => {
    if (category.title === 'Alphabets') {
      router.push('/alphabets');
    } else if (category.title === 'Animals') {
      router.push('/animals');
    } else {
      alert(`${category.title} module coming soon!`);
    }
  };

  const renderItem = ({ item }) => (
    <CategoryCard
      title={item.title}
      iconName={item.icon}
      color={item.color}
      onPress={() => handleCategoryPress(item)}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>FirstLearn 🌱</Text>
        <Text style={styles.subtitle}>What shall we learn today?</Text>
      </View>
      <FlatList
        data={CATEGORIES}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    fontWeight: '500',
  },
  listContainer: {
    padding: 10,
  },
});
