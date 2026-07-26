import { View, Text } from 'react-native';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStack } from './MainNav';
import Login from '../screens/auth/LoginScreen/Login';
import Signup from '../screens/auth/signup/Signup';

export default function AuthStackComponent() {
  const Stack = createNativeStackNavigator<AuthStack>();
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" component={Login} />
      <Stack.Screen name="signup" component={Signup} />
    </Stack.Navigator>
  );
}
