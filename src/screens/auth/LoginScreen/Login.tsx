import { View, Text, TextInput } from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { style } from './style';
import { Controller, useForm } from 'react-hook-form';
import { loginFormType, loginSchema } from './loginSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import Icon from 'react-native-vector-icons/AntDesign';
import Lock from 'react-native-vector-icons/Ionicons';
export default function Login() {
  const Insents = useSafeAreaInsets();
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
                onChange={onChange}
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
                onChange={onChange}
                secureTextEntry={true}
                style={style.passwordInput}
                placeholder="Password"
              />
            )}
          />
          <View style={style.passIcon}>
            <Lock name="lock-closed-outline" size={15} />
          </View>
        </View>
        {errors.password && (
          <Text style={style.emailError}>{errors.email?.message}</Text>
        )}
      </View>
    </View>
  );
}
