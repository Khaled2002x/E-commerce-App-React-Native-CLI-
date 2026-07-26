import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProductDetailsType } from '../types/ProductDetails';
import AuthStackComponent from './AuthStack';
import MainStack from './MainStack/MainStack';
import { useSelector } from 'react-redux';
import { RootState } from '../Redux/store';
export default function MainNav() {
  const Stack = createNativeStackNavigator<RootStack>();
  const isLogin = useSelector((state: RootState) => state.auth.token);
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        {isLogin ? (
          <Stack.Screen
            options={{ headerShown: false }}
            name="mainStack"
            component={MainStack}
          />
        ) : (
          <Stack.Screen
            options={{ headerShown: false }}
            name="authStack"
            component={AuthStackComponent}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
export type RootStack = {
  authStack: AuthStack;
  mainStack: mainStack;
};
export type AuthStack = {
  login: undefined;
  forggetPass: undefined;
  signup: undefined;
};
export type mainStack = {
  mainTabs: mainTabs;
  productDetails: ProductDetailsType;
};
export type mainTabs = {
  home: undefined;
  wishList: undefined;
  cart: undefined;
  search: undefined;
  setting: undefined;
};
