import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { mainTabs } from '../MainNav';
import Home from '../../screens/home/Home';
import WishList from '../../screens/wishList/WishList';
import Cart from '../../screens/Cart/Cart';
import Setting from '../../screens/setting/Setting';

export default function MainTab() {
  const Stack = createNativeStackNavigator<mainTabs>();
  return (
    <Stack.Navigator>
      <Stack.Screen name="home" component={Home} />
      <Stack.Screen name="wishList" component={WishList} />
      <Stack.Screen name="cart" component={Cart} />
      <Stack.Screen name="setting" component={Setting} />
    </Stack.Navigator>
  );
}
