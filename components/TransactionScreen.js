import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TouchableOpacity,
  FlatList,
  Platform,
} from 'react-native';

export default function TransactionsScreen({ navigation, route }) {
  const { cartItems = [] } = route.params || {};
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (cartItems.length > 0 || route.params?.email) {
      setEmail(route.params.email);
      setIsLoggedIn(true);
    }
  }, [cartItems]);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.name}>{item.name || item.title}</Text>
        <Text style={styles.price}>Ghc {item.price?.toFixed(2)}</Text>
        <Text style={styles.quantity}>Qty: {item.quantity}</Text>
        <Text>Status: Purchased</Text>
      </View>
    </View>
  );

  const onLoginPress = () => {
    navigation.navigate('LoginScreen');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ImageBackground
        source={require('../assets/profile-background.jpg')}
        resizeMode="cover"
        style={styles.bg}
        imageStyle={styles.bgImage}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Recent Transactions</Text>
          <Text style={styles.headerSubtitle}>Track your orders & payments</Text>
        </View>

        <View style={styles.card}>
          {!isLoggedIn ? (
            <>
              <Text style={styles.emptyTitle}>You're almost there</Text>
              <Text style={styles.emptyText}>
                Please login to view recent transactions.
              </Text>

              <View style={styles.divider} />

              <View style={styles.ctaRow}>
                <TouchableOpacity style={styles.loginButton} onPress={onLoginPress}>
                  <Text style={styles.loginText}>Login</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.exploreBtn}
                  onPress={() => navigation.navigate('HomeTab')}
                >
                  <Text style={styles.exploreText}>Browse Collections</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.sectionTitle}>Your Transactions</Text>
              <Text style={styles.sectionTitle}>Latest</Text>

              <FlatList
                data={cartItems}
                keyExtractor={(item, index) => (item._id ? item._id.toString() : index.toString())}
                renderItem={renderItem}
                contentContainerStyle={{ paddingBottom: 120 }}
              />

              <TouchableOpacity style={styles.viewAllBtn}>
                <Text style={styles.viewAllText}>View all transactions</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        <Text style={styles.smallNote}>
          Transactions are stored securely and encrypted end-to-end.
        </Text>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f6f7f9',
  },
  bg: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 30 : 20,
  },
  bgImage: {
    opacity: 0.06,
  },
  header: {
    marginBottom: 18,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827',
  },
  headerSubtitle: {
    marginTop: 6,
    color: '#6b7280',
    fontSize: 14,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
    borderWidth: 1,
    borderColor: '#f0f1f4',
    marginBottom: 12,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  details: {
    flex: 1,
  },
  name: {
    fontWeight: '700',
    fontSize: 16,
  },
  price: {
    color: '#374151',
    fontSize: 14,
  },
  quantity: {
    fontSize: 14,
    color: '#6b7280',
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f1724',
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
  },
  divider: {
    height: 1,
    backgroundColor: '#eef2f7',
    marginVertical: 18,
    borderRadius: 1,
  },
  ctaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  loginButton: {
    flex: 1,
    backgroundColor: '#374151',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 8,
  },
  loginText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  exploreBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e6e9ef',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  exploreText: {
    color: '#374151',
    fontWeight: '600',
    fontSize: 15,
  },
  smallNote: {
    marginTop: 14,
    color: '#9ca3af',
    fontSize: 12,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  viewAllBtn: {
    marginTop: 16,
    backgroundColor: '#111827',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  viewAllText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});
