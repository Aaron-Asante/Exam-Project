import React from 'react';
import { FlatList, Image, StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { useRoute } from '@react-navigation/native';

export default function Checkout({ navigation }) {
  const route = useRoute();
  const { cartItems } = route.params;

  const calculateTotal = () => {
    return cartItems
      .reduce((sum, item) => sum + item.price * item.quantity, 0)
      .toFixed(2);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>Ghc {item.price.toFixed(2)}</Text>
        <Text style={styles.quantity}>Qty: {item.quantity}</Text>
      </View>
    </View>
  );

  const onPlaceOrder = () => {
    Alert.alert("Order Placed", "Your order has been placed successfully!");
    navigation.navigate('Transactions', {cartItems });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.header}>Checkout</Text>

      {/* Cart Items */}
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item._id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      {/* Sticky Footer */}
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Est. Total</Text>
          <Text style={styles.totalValue}>Ghc {calculateTotal()}</Text>
        </View>
        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={onPlaceOrder}
        >
          <Text style={styles.checkoutButtonText} >Place Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    padding: 20,
    textAlign: 'center',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginVertical: 8,
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 8,
    resizeMode: 'cover',
    marginRight: 12,
  },
  details: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  price: {
    fontSize: 15,
    color: '#ff5252',
    fontWeight: '600',
  },
  quantity: {
    fontSize: 13,
    color: '#777',
    marginTop: 4,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    marginBottom: 20,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ff5252',
  },
  checkoutButton: {
    backgroundColor: '#ff5252',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
});
