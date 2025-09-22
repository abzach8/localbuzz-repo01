import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { launchImageLibrary, launchCamera, ImagePickerResponse, MediaType } from 'react-native-image-picker';
import { theme } from '../../utils/theme';

const ProductSearchScreen: React.FC = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleTextSearch = () => {
    if (searchQuery.trim()) {
      navigation.navigate('ProductSearchResults', { searchQuery });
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
      'Select Image',
      'Choose image source',
      [
        {
          text: 'Camera',
          onPress: () => {
            launchCamera(options, (response: ImagePickerResponse) => {
              if (response.assets && response.assets[0]) {
                const imageUri = response.assets[0].uri;
                setSelectedImage(imageUri);
                navigation.navigate('ProductSearchResults', { imageUri });
              }
            });
          },
        },
        {
          text: 'Gallery',
          onPress: () => {
            launchImageLibrary(options, (response: ImagePickerResponse) => {
              if (response.assets && response.assets[0]) {
                const imageUri = response.assets[0].uri;
                setSelectedImage(imageUri);
                navigation.navigate('ProductSearchResults', { imageUri });
              }
            });
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const recentSearches = ['Spanner 14mm', 'Chrome Tools', 'Hardware Tools'];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Find what you need</Text>
        <Text style={styles.subtitle}>Search by text or image</Text>
      </View>

      {/* Search Input */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="What are you looking for?"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleTextSearch}
          />
          <TouchableOpacity style={styles.searchButton} onPress={handleTextSearch}>
            <Text style={styles.searchButtonText}>🔍</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Image Search */}
      <View style={styles.imageSearchContainer}>
        <TouchableOpacity style={styles.imageSearchButton} onPress={handleImageSearch}>
          <Text style={styles.imageSearchIcon}>📷</Text>
          <Text style={styles.imageSearchText}>Search by Image</Text>
          <Text style={styles.imageSearchSubtext}>Take a photo or upload from gallery</Text>
        </TouchableOpacity>
      </View>

      {/* Recent Searches */}
      <View style={styles.recentContainer}>
        <Text style={styles.recentTitle}>Recent Searches</Text>
        {recentSearches.map((search, index) => (
          <TouchableOpacity
            key={index}
            style={styles.recentItem}
            onPress={() => {
              setSearchQuery(search);
              navigation.navigate('ProductSearchResults', { searchQuery: search });
            }}
          >
            <Text style={styles.recentItemText}>{search}</Text>
            <Text style={styles.recentItemIcon}>↗️</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Chat Suggestion */}
      <View style={styles.chatContainer}>
        <Text style={styles.chatTitle}>Need help finding something?</Text>
        <TouchableOpacity
          style={styles.chatButton}
          onPress={() => navigation.navigate('Chat', { conversationId: 'new', userType: 'shopper' })}
        >
          <Text style={styles.chatButtonText}>💬 Chat with AI Assistant</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  searchContainer: {
    padding: 20,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    paddingHorizontal: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchInput: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: theme.colors.text,
  },
  searchButton: {
    padding: 10,
  },
  searchButtonText: {
    fontSize: 20,
  },
  imageSearchContainer: {
    padding: 20,
  },
  imageSearchButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imageSearchIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  imageSearchText: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  imageSearchSubtext: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  recentContainer: {
    padding: 20,
  },
  recentTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 16,
  },
  recentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  recentItemText: {
    fontSize: 16,
    color: theme.colors.text,
  },
  recentItemIcon: {
    fontSize: 16,
  },
  chatContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  chatTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 16,
    textAlign: 'center',
  },
  chatButton: {
    backgroundColor: theme.colors.accent,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  chatButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

export default ProductSearchScreen;