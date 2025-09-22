import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { launchImageLibrary, launchCamera, ImagePickerResponse, MediaType } from 'react-native-image-picker';
import { theme, spacing } from '@utils/theme';

const ShopperHomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    if (searchQuery.trim()) {
      // navigation.navigate('ProductSearchResults', { searchQuery });
    } else {
      // navigation.navigate('ProductSearch');
    }
  };

  const handleImageSearch = () => {
    const options = {
      mediaType: 'photo' as MediaType,
      includeBase64: false,
      maxHeight: 2000,
      maxWidth: 2000,
    };

    Alert.alert(
      'Search by Image',
      'Take a photo or choose from gallery',
      [
        {
          text: 'Camera',
          onPress: () => {
            launchCamera(options, (response: ImagePickerResponse) => {
              if (response.assets && response.assets[0]) {
                // navigation.navigate('ProductSearchResults', { imageUri: response.assets[0].uri });
              }
            });
          },
        },
        {
          text: 'Gallery',
          onPress: () => {
            launchImageLibrary(options, (response: ImagePickerResponse) => {
              if (response.assets && response.assets[0]) {
                // navigation.navigate('ProductSearchResults', { imageUri: response.assets[0].uri });
              }
            });
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const startChatSearch = () => {
    // navigation.navigate('Chat', { conversationId: 'search', userType: 'shopper' });
  };

  const categories = [
    { id: '1', name: 'Tools', icon: '🔧', color: '#3498db' },
    { id: '2', name: 'Electronics', icon: '📱', color: '#9b59b6' },
    { id: '3', name: 'Home & Garden', icon: '🏡', color: '#27ae60' },
    { id: '4', name: 'Clothing', icon: '👕', color: '#e74c3c' },
    { id: '5', name: 'Books', icon: '📚', color: '#f39c12' },
    { id: '6', name: 'Sports', icon: '⚽', color: '#1abc9c' },
  ];

  const recentSearches = [
    { id: '1', query: 'Spanner 14mm', time: '2 hours ago' },
    { id: '2', query: 'Chrome Tools', time: '1 day ago' },
    { id: '3', query: 'Hardware Kit', time: '3 days ago' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Good morning!</Text>
        <Text style={styles.subtitle}>What are you looking for today?</Text>
      </View>

      {/* Main Search Card */}
      <View style={styles.searchCard}>
        <Text style={styles.searchTitle}>Find anything you need</Text>
        
        {/* Chat Search Button */}
        <TouchableOpacity style={styles.chatSearchButton} onPress={startChatSearch}>
          <View style={styles.chatIcon}>
            <Text style={styles.chatIconText}>💬</Text>
          </View>
          <View style={styles.chatTextContainer}>
            <Text style={styles.chatButtonTitle}>Chat with AI Assistant</Text>
            <Text style={styles.chatButtonSubtitle}>Describe what you're looking for</Text>
          </View>
        </TouchableOpacity>

        {/* Search Input */}
        <View style={styles.searchInputContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search for products..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
          />
          <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <Text style={styles.searchButtonIcon}>🔍</Text>
          </TouchableOpacity>
        </View>

        {/* Image Search */}
        <TouchableOpacity style={styles.imageSearchButton} onPress={handleImageSearch}>
          <Text style={styles.imageSearchIcon}>📷</Text>
          <Text style={styles.imageSearchText}>Search by Image</Text>
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Browse Categories</Text>
        <View style={styles.categoriesGrid}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[styles.categoryCard, { backgroundColor: category.color }]}
              onPress={() => {
                // navigation.navigate('ProductSearchResults', { searchQuery: category.name });
              }}
            >
              <Text style={styles.categoryIcon}>{category.icon}</Text>
              <Text style={styles.categoryName}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Recent Searches */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Searches</Text>
        {recentSearches.map((search) => (
          <TouchableOpacity
            key={search.id}
            style={styles.recentSearchItem}
            onPress={() => {
              setSearchQuery(search.query);
              // navigation.navigate('ProductSearchResults', { searchQuery: search.query });
            }}
          >
            <View style={styles.recentSearchContent}>
              <Text style={styles.recentSearchQuery}>{search.query}</Text>
              <Text style={styles.recentSearchTime}>{search.time}</Text>
            </View>
            <Text style={styles.recentSearchArrow}>→</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsContainer}>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => {
              // navigation.navigate('Orders');
            }}
          >
            <Text style={styles.quickActionIcon}>📦</Text>
            <Text style={styles.quickActionText}>My Orders</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => {
              // navigation.navigate('Favorites');
            }}
          >
            <Text style={styles.quickActionIcon}>❤️</Text>
            <Text style={styles.quickActionText}>Favorites</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => {
              // navigation.navigate('Profile');
            }}
          >
            <Text style={styles.quickActionIcon}>👤</Text>
            <Text style={styles.quickActionText}>Profile</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fbfc',
  },
  header: {
    padding: 20,
    paddingTop: 40,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0d181b',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#4c869a',
  },
  searchCard: {
    margin: 16,
    padding: 20,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  searchTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0d181b',
    marginBottom: 16,
    textAlign: 'center',
  },
  chatSearchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#13b6ec',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  chatIcon: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  chatIconText: {
    fontSize: 24,
  },
  chatTextContainer: {
    flex: 1,
  },
  chatButtonTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  chatButtonSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e7f0f3',
    borderRadius: 12,
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    height: 48,
    fontSize: 16,
    color: '#0d181b',
  },
  searchButton: {
    padding: 8,
  },
  searchButtonIcon: {
    fontSize: 20,
  },
  imageSearchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e7f0f3',
    padding: 12,
    borderRadius: 8,
  },
  imageSearchIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  imageSearchText: {
    fontSize: 16,
    color: '#0d181b',
    fontWeight: '500',
  },
  section: {
    margin: 16,
    marginTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0d181b',
    marginBottom: 12,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  categoryCard: {
    width: '30%',
    aspectRatio: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  categoryName: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  recentSearchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  recentSearchContent: {
    flex: 1,
  },
  recentSearchQuery: {
    fontSize: 16,
    color: '#0d181b',
    marginBottom: 2,
  },
  recentSearchTime: {
    fontSize: 14,
    color: '#4c869a',
  },
  recentSearchArrow: {
    fontSize: 18,
    color: '#4c869a',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  quickActionButton: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    flex: 1,
    marginHorizontal: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  quickActionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 14,
    color: '#0d181b',
    fontWeight: '500',
  },
});

export default ShopperHomeScreen;