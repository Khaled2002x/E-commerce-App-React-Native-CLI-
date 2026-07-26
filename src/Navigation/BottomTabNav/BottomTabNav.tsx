import React from 'react';
import { createNativeBottomTabNavigator } from '@react-navigation/bottom-tabs/unstable';

import { mainTabs } from '../MainNav';

import Home from '../../screens/home/Home';
import WishList from '../../screens/wishList/WishList';
import Cart from '../../screens/Cart/Cart';
import Setting from '../../screens/setting/Setting';
import Search from '../../screens/search/Search';
import Icon from 'react-native-vector-icons/Ionicons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator<mainTabs>();

export default function BottomTabNav() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="home"
        component={Home}
        options={{
          tabBarIcon: ({ focused }) => (
            <Icon name={focused ? 'home' : 'home-outline'} size={24} />
          ),
        }}
      />

      <Tab.Screen
        name="wishList"
        component={WishList}
        options={{
          tabBarIcon: ({ focused }) => (
            <Icon name={focused ? 'heart' : 'heart-outline'} size={24} />
          ),
        }}
      />

      <Tab.Screen
        name="cart"
        component={Cart}
        options={{
          tabBarIcon: ({ focused }) => (
            <Icon name={focused ? 'cart' : 'cart-outline'} size={24} />
          ),

          // Cart-specific options
          tabBarBadge: 3,
        }}
      />

      <Tab.Screen
        name="search"
        component={Search}
        options={{
          tabBarIcon: ({ focused }) => (
            <Icon name={focused ? 'search' : 'search-outline'} size={24} />
          ),
        }}
      />

      <Tab.Screen
        name="setting"
        component={Setting}
        options={{
          tabBarIcon: ({ focused }) => (
            <Icon name={focused ? 'settings' : 'settings-outline'} size={24} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
