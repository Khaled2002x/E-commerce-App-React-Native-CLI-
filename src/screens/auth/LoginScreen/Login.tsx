import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { style } from './style';
import { Controller, useForm } from 'react-hook-form';
import { loginFormType, loginSchema } from './loginSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import Icon from 'react-native-vector-icons/AntDesign';
import Lock from 'react-native-vector-icons/Ionicons';
import { colors } from '../../../constants/colors';
import { apiClient } from '../../../api/apiClient';
import { LoginFormResponse } from '../../../types/Login';
import {
  AuthStack,
  mainStack,
  mainTabs,
  RootStack,
} from '../../../Navigation/MainNav';
import { useDispatch, useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SetToken } from '../../../Redux/Slices/authSlice';
import { RootState } from '../../../Redux/store';
import { useNavigation } from '@react-navigation/native';
type NavigationProp = NativeStackNavigationProp<AuthStack>;
export default function Login() {
  const navigation = useNavigation<NavigationProp>();
  console.log('navigation:', navigation);
  const Insents = useSafeAreaInsets();
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.auth.token);
  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
  } = useForm<loginFormType>({
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onChange',
    resolver: zodResolver(loginSchema),
  });
  const onSubmit = async (data: loginFormType) => {
    console.log(data);
    if (isSubmitting) return;
    try {
      const response = await apiClient.auth.login<
        loginFormType,
        LoginFormResponse
      >(data);
      if (response?.data?.message === 'success') {
        Toast.show({
          text1: response?.data?.message ?? 'success',
          type: 'success',
          position: 'top',
        });
      }
      console.log(token);
    } catch (error) {
      Toast.show({
        text1: 'Login failed',
        type: 'error',
        position: 'top',
      });
    }
  };

  return (
    <View
      style={{
        paddingTop: Insents.top,
        paddingBottom: Insents.bottom,
        paddingHorizontal: 26,
        backgroundColor: 'white',
        flex: 1,
      }}
    >
      <Text style={style.header}>Welcome Back!</Text>
      <View style={style.form}>
        <View style={style.email}>
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value, onBlur } }) => (
              <TextInput
                value={value}
                onChangeText={onChange}
                style={style.emailInput}
                placeholder="User name or Email"
              />
            )}
          />
          <View style={style.userIcon}>
            <Icon name="user" size={15} />
          </View>
        </View>
        {errors.email && (
          <Text style={style.emailError}>{errors.email?.message}</Text>
        )}
        <View style={style.password}>
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value, onBlur } }) => (
              <TextInput
                value={value}
                onChangeText={onChange}
                secureTextEntry={true}
                style={style.passwordInput}
                placeholder="Password"
              />
            )}
          />
          <View style={style.passIcon}>
            <Lock name="lock-closed-outline" size={15} />
          </View>
          <View style={style.eye}>
            <Lock name="eye" size={15} />
          </View>
        </View>
        <View style={{ justifyContent: 'space-between', marginVertical: 10 }}>
          {errors.password && (
            <Text style={style.emailError}>{errors?.password?.message}</Text>
          )}
          <Text style={{ color: colors.offRed, alignSelf: 'flex-end' }}>
            Forgot Password?
          </Text>
        </View>
      </View>
      <TouchableOpacity
        disabled={isSubmitting}
        onPress={handleSubmit(onSubmit)}
        style={style.supmit}
      >
        <Text style={style.submitText}>Login</Text>
      </TouchableOpacity>
      <View
        style={{
          flexDirection: 'row',
          gap: 3,
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 25,
        }}
      >
        <Text>Create An Account?</Text>
        <Text
          onPress={() => navigation.navigate('signup')}
          style={{ color: colors.offRed }}
        >
          Sign Up
        </Text>
      </View>
    </View>
  );
}
