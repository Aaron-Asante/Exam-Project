import React, { useRef, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  Image, 
  ScrollView, 
  TouchableOpacity, 
  Animated 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from './CartProvider'; // Assuming you have a CartProvider for managing cart state 


export default function ProductDetail({ navigation,route }) {
  const { product } = route.params;
  const { addToCart } = useCart();

  // Fade-in animation for image
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: '#f9f9f9' }}>
      <LinearGradient colors={['#fdfdfd', '#f3f3f3']} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container}>

          {/* Product Image */}
          <Animated.View style={[styles.imageContainer, { opacity: fadeAnim }]}>
            <Image source={{ uri: product.image }} style={styles.image} />
          </Animated.View>

          {/* Product Info */}
          <View style={styles.infoCard}>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.price}>${product.price}</Text>
            
            {/* Ratings */}
            <View style={styles.ratingRow}>
              {[...Array(5)].map((_, i) => (
                <Ionicons 
                  key={i} 
                  name={i < 4 ? "star" : "star-outline"} 
                  size={18} 
                  color="#fbbf24" 
                />
              ))}
              <Text style={styles.ratingText}>(42 Reviews)</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.descCard}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>
        </ScrollView>

        {/* Floating Action Buttons */}
        <View style={styles.floatingBar}>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#4b5563' }]} onPress={() => addToCart(product)}>
            <Text style={styles.actionText}>Add to Cart</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#59fd57ff' }]} onPress={() => navigation.navigate('Checkout', {
            cartItems: [{ ...product, quantity: 1 }] // Pass the current product
          })}> 
            <Text style={styles.actionText}>Buy Now</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 100, // space for floating bar
    alignItems: 'center',
    padding: 20,
  },
  imageContainer: {
    backgroundColor: '#fff',
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    marginBottom: 20,
  },
  image: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
  },
  infoCard: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 5,
  },
  price: {
    fontSize: 20,
    fontWeight: '600',
    color: '#e63946',
    marginBottom: 10,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#666',
  },
  descCard: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    elevation: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#444',
  },
  description: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
  },
  floatingBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    justifyContent: 'space-between',
    marginBottom: 35,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  actionText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
