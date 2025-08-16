import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useState,useEffect, } from 'react';
import axios from 'axios';
import { StyleSheet, Text, View, Image, TouchableOpacity, } from 'react-native';
import ProductCard from '../components/ProductCard';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCart } from '../components/CartProvider'; 
import { SafeAreaView } from 'react-native-safe-area-context';


const TopTab = createMaterialTopTabNavigator();
const CART_ITEMS = 'CART_ITEMS';

export const storeCartItems = async (items) => {
  try {
    await AsyncStorage.setItem(CART_ITEMS, JSON.stringify(items));
  } catch (e) {
    console.error(e);
  }
};

export const getCartItems = async () => {
  try {
    const items = await AsyncStorage.getItem(CART_ITEMS);
    return items ? JSON.parse(items) : [];
  } catch (e) {
    console.error(e);
  }
};

//All stocks tab
 export function AllScreen({navigation}) {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const { addToCart } = useCart(); // Get the addToCart function from context

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await axios.get('https://callistawears-api.onrender.com/products');
      setProducts(response.data);
    };
     
    const loadCartItems = async () => {
      const items = await getCartItems();
      if (items) {
        setCartItems(items);
      }
    };

    fetchProducts();
    loadCartItems();
  },[])  
  return(
    <View>
        <ProductCard 
        products={products}
        addToCart={addToCart}
        onProductPress={(product) => navigation.navigate('ProductDetail', { product })}
      />
      </View> 
  )}


  //HPScreen
  function DisplayHpMachines({navigation}) {
    const [products, setProducts] = useState([]);
    const [cartItems, setCartItems] = useState([]);
    const { addToCart } = useCart(); // Get the addToCart function from context
  
    useEffect(() => {
      const fetchHPProducts = async () => {
        try {
          const response = await axios.get('https://callistawears-api.onrender.com/products/brand/HP');
          setProducts(response.data);
        } catch (error) {
          console.error("Error fetching HP products:", error);
        }
      };

      const loadCartItems = async () => {
        const items = await getCartItems();
        if (items) {
          setCartItems(items);
        }
      };
  
      fetchHPProducts();
      loadCartItems();
    }, []);
  
    return (
      <View>
        <ProductCard 
          products={products}
          addToCart={addToCart}
          onProductPress={(product) => navigation.navigate('ProductDetail', { product })}
        />
      </View>
    );
  }

  //Dell Screen
  function DisplayDellMachines({navigation}) {
    const [products, setProducts] = useState([]);
    const [cartItems, setCartItems] = useState([]);
    const { addToCart } = useCart(); 
  
    useEffect(() => {
      const fetchDellProducts = async () => {
        try {
          const response = await axios.get('https://callistawears-api.onrender.com/products/brand/Dell');
          setProducts(response.data);
        } catch (error) {
          console.error("Error fetching Dell products:", error);
        }
      };

      const loadCartItems = async () => {
        const items = await getCartItems();
        if (items) {
          setCartItems(items);
        }
      };
  
      fetchDellProducts();
      loadCartItems();
    }, []);
  
    return (
      <View>
        <ProductCard 
          products={products}
          addToCart={addToCart}
          onProductPress={(product) => navigation.navigate('ProductDetail', { product })}
        />
      </View>
    );
  }


//Lenovo
function DisplayLenovoMachines({navigation}) {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const { addToCart } = useCart(); 

  useEffect(() => {
    const fetchLenovoProducts = async () => {
      try {
        const response = await axios.get('https://callistawears-api.onrender.com/products/brand/Lenovo');
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching Lenovo products:", error);
      }
    };

    const loadCartItems = async () => {
      const items = await getCartItems();
      if (items) {
        setCartItems(items);
      }
    };

    fetchLenovoProducts();
    loadCartItems();  
  }, []);

  return (
    <View>
      <ProductCard 
        products={products}
        addToCart={addToCart}
        onProductPress={(product) => navigation.navigate('ProductDetail', { product })}
      />
    </View>
  );
}

  //MacScreen
  function DisplayMacMachines({navigation}){
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const { addToCart } = useCart(); 

  useEffect(() => {
    const fetchMacProducts = async () => {
      try {
        const response = await axios.get('https://callistawears-api.onrender.com/products/brand/Mac');
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching Mac products:", error);
      }
    };

    const loadCartItems = async () => {
      const items = await getCartItems();
      if (items) {
        setCartItems(items);
      }
    };

    fetchMacProducts();
    loadCartItems();  
  }, []);

  return (
    <View>
      <ProductCard 
        products={products}
        addToCart={addToCart}
        onProductPress={(product) => navigation.navigate('ProductDetail', { product })}
      />
    </View>
    )
  }


  //Main HomeScreen
  export default function HomeScreen(){
    return(
      <SafeAreaView style={styles.container}>
    {/* New Header Design */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerGreeting}>Hello, Welcome to Laptop Hub</Text>
            <Text style={styles.headerTitle}>Discover Quality Laptops</Text>
          </View>
        </View>

        <View style={styles.decorativeLine}></View>

      </View>

      

      <TopTab.Navigator
        screenOptions={{
          tabBarScrollEnabled: true,
          tabBarItemStyle: { width: 100 },
          tabBarLabelStyle: { fontSize: 10, fontWeight: 'bold' },
          tabBarIndicatorStyle: { backgroundColor: '#464646ff', height: 2 },
          tabBarStyle: { backgroundColor: '#919191ff', elevation: 0 },
          tabBarActiveTintColor: 'white',
          tabBarInactiveTintColor: 'black',
          tabBarPressColor: 'transparent',
          tabBarLabelPosition: 'below-icon',
          tabBarShowIcon: true,
          
        }}
      >
      <TopTab.Screen name='All' component={AllScreen}/>
      <TopTab.Screen name='HP' component={DisplayHpMachines}/>
      <TopTab.Screen name='Dell' component={DisplayDellMachines}/>
      <TopTab.Screen name='Lenovo' component={DisplayLenovoMachines}/>
      <TopTab.Screen name='Mac' component={DisplayMacMachines}/>
      

    </TopTab.Navigator>
    </SafeAreaView>
    )
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:"white",
      marginTop:2,
      
      
    },
    // Header Styles
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    elevation: 5,
    backgroundColor: '#363636ff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerGreeting: {
    fontSize: 16,
    color: '#888',
    fontFamily: 'sans-serif-light',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 5,
  },
  });