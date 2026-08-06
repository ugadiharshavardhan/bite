import React from 'react';
import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OfferScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Offers & Deals</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600' }}
            style={styles.bannerImage}
          />
          <View style={styles.cardBody}>
            <Text style={styles.cardPromo}>50% OFF</Text>
            <Text style={styles.cardTitle}>First Order Discount</Text>
            <Text style={styles.cardDesc}>Use code BITE50 to get 50% off on your first order. Minimum value $15.</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600' }}
            style={styles.bannerImage}
          />
          <View style={styles.cardBody}>
            <Text style={styles.cardPromo}>FREE DELIVERY</Text>
            <Text style={styles.cardTitle}>Midweek Feasts</Text>
            <Text style={styles.cardDesc}>Get free delivery on all orders above $20 every Wednesday.</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  scrollContent: {
    padding: 20,
    gap: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  bannerImage: {
    width: '100%',
    height: 160,
  },
  cardBody: {
    padding: 16,
  },
  cardPromo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF8A00',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
  },
  cardDesc: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
