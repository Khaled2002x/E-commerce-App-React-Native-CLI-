import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { mainStack } from '../MainNav';
import ProductDetails from '../../screens/productSetails/ProductDetails';
import BottomTabNav from '../BottomTabNav/BottomTabNav';

export default function MainStack() {
  const Stack = createNativeStackNavigator<mainStack>();
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="mainTabs" component={BottomTabNav} />
      <Stack.Screen name="productDetails" component={ProductDetails} />
    </Stack.Navigator>
  );
}
