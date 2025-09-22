import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import { theme } from '../../utils/theme';

interface Bid {
  id: string;
  requestId: string;
  amount: number;
  status: 'open' | 'closed' | 'won' | 'lost';
  customer: string;
  timeToFirstBid: string;
}

const BidsManagementScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [bids] = useState<Bid[]>([
    {
      id: '1',
      requestId: 'REQ-12345',
      amount: 5000,
      status: 'open',
      customer: 'John Doe',
      timeToFirstBid: '12 min',
    },
    {
      id: '2',
      requestId: 'REQ-67890',
      amount: 7500,
      status: 'closed',
      customer: 'Jane Smith',
      timeToFirstBid: '8 min',
    },
    {
      id: '3',
      requestId: 'REQ-24680',
      amount: 3200,
      status: 'open',
      customer: 'Bob Wilson',
      timeToFirstBid: '15 min',
    },
  ]);

  const filteredBids = bids.filter(bid =>
    bid.requestId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bid.customer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    bidsReceived: 23,
    timeToFirstBid: '12 min',
    winRate: '65%',
  };

  const renderBid = ({ item }: { item: Bid }) => (
    <TouchableOpacity style={styles.bidCard}>
      <View style={styles.bidInfo}>
        <Text style={styles.requestId}>{item.requestId}</Text>
        <Text style={[
          styles.status,
          { color: item.status === 'open' ? theme.colors.primary : theme.colors.secondary }
        ]}>
          Status: {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
        </Text>
        <Text style={styles.customer}>{item.customer}</Text>
      </View>
      <View style={styles.bidAmount}>
        <Text style={styles.amount}>₹{item.amount.toLocaleString()}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Bids Received</Text>
          <Text style={styles.statValue}>{stats.bidsReceived}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Time-to-First-Bid</Text>
          <Text style={styles.statValue}>{stats.timeToFirstBid}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Win Rate</Text>
          <Text style={styles.statValue}>{stats.winRate}</Text>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search bids"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Recent Bids */}
      <Text style={styles.sectionTitle}>Recent Bids</Text>
      <FlatList
        data={filteredBids}
        renderItem={renderBid}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.bidsList}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
  },
  statCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  statLabel: {
    fontSize: 14,
    color: theme.colors.text,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  searchContainer: {
    padding: 16,
  },
  searchInput: {
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  bidsList: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  bidCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  bidInfo: {
    flex: 1,
  },
  requestId: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  status: {
    fontSize: 14,
    marginBottom: 4,
  },
  customer: {
    fontSize: 14,
    color: theme.colors.secondary,
  },
  bidAmount: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
});

export default BidsManagementScreen;