import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from './screens/WelcomeScreen';
import HomeScreen from './screens/HomeScreen';
import CartScreen from './screens/CartScreen';
import { Ionicons } from '@expo/vector-icons';
import ProductDetail from './components/ProductDetail';
import { CartProvider } from './components/CartProvider';
import Profile from './screens/Profile';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import SettingsScreen from './screens/SettingsScreen';
import LoginScreen from './screens/LoginScreen';
import AccountDetail from './components/AccountDetail';
import TransactionScreen from './components/TransactionScreen';
import RegisterScreen from './screens/RegisterScreen';
import Checkout from './components/Checkout';


const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

function HomeTab() {
    return (
          <Tabs.Navigator initialRouteName='Home'>
              <Tabs.Screen  options={{
                headerShown: false,
                tabBarIcon: ({ color, size }) => (
                  <Ionicons name="home" size={size} color={color} />
                ),
              }}
               name='Home' component={HomeScreen}
               />

              <Tabs.Screen  options={{
                  headerShown: false,
                tabBarIcon: ({ color, size }) => (
                  <Ionicons name="cart" size={size} color={color} />
                ),
              }} 
              name='Cart' component={CartScreen}/>

              <Tabs.Screen  options={{
                 headerShown:false,
                tabBarIcon: ({ color, size }) => (
                  <Ionicons name="person-outline" size={size} color={color} />
                ),
              }} 
              name='Profile' component={Profile}/>
          </Tabs.Navigator>
    );
  }

  //output
export default function App() {
  return (
  <CartProvider>
    <GestureHandlerRootView style={{ flex: 1 }}>
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Welcome" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="HomeTab" component={HomeTab} />
        <Stack.Screen name="ProductDetail" component={ProductDetail} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="Account" component={AccountDetail} />
        <Stack.Screen name="Transactions" component={TransactionScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Checkout" component={Checkout} />
      </Stack.Navigator>
    </NavigationContainer>
    </GestureHandlerRootView>
  </CartProvider>
  );
}

