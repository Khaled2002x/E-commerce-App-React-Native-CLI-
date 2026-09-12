import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { style } from './style';
import { Controller, useForm } from 'react-hook-form';
import { signUpFormType, signUpSchema } from './signUpschema';
import { zodResolver } from '@hookform/resolvers/zod';
import Icon from 'react-native-vector-icons/AntDesign';
import Lock from 'react-native-vector-icons/Ionicons';
import { colors } from '../../../constants/colors';
import { apiClient } from '../../../api/apiClient';
import { LoginFormResponse } from '../../../types/Login';
import { mainStack, mainTabs } from '../../../Navigation/MainNav';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SetToken } from '../../../Redux/Slices/authSlice';
import { RootState } from '../../../Redux/store';
export default function Login() {
  const Insents = useSafeAreaInsets();
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.auth.token);
  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
  } = useForm<signUpFormType>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      phone: '',
    },
    mode: 'onChange',
    resolver: zodResolver(signUpSchema),
  });
  const onSubmit = async (data: signUpFormType) => {
    console.log(data);
    if (isSubmitting) return;
    try {
      const response = await apiClient.auth.signup<
        signUpFormType,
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
        text1: error instanceof Error ? error?.message : 'An error occurred',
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
      <Text style={style.header}>Create an account</Text>
      <View style={style.form}>
        <View style={style.name}>
          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, value, onBlur } }) => (
              <TextInput
                value={value}
                onChangeText={onChange}
                style={style.emailInput}
                placeholder="name "
              />
            )}
          />
          {errors?.name && (
            <Text style={style.emailError}>{errors?.name?.message}</Text>
          )}
        </View>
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
        </View>
        <View style={style.email}>
          <Controller
            name="rePassword"
            control={control}
            render={({ field: { onBlur, onChange, value } }) => {
              return (
                <TextInput
                  value={value}
                  onChangeText={onChange}
                  style={style.passwordInput}
                  placeholder="please confirm your password"
                  secureTextEntry
                />
              );
            }}
          />
          <View style={style.eye}>
            <Icon name="eye" size={15} />
          </View>
        </View>
        {errors?.rePassword && (
          <Text style={style.emailError}>{errors?.rePassword?.message}</Text>
        )}
        <View style={style.email}>
          <Controller
            name="phone"
            control={control}
            render={({ field: { onBlur, onChange, value } }) => {
              return (
                <TextInput
                  value={value}
                  onChangeText={onChange}
                  style={style.phone}
                  placeholder="please write your phone"
                />
              );
            }}
          />
        </View>
        {errors?.rePassword && (
          <Text style={style.emailError}>{errors?.phone?.message}</Text>
        )}
      </View>
      <TouchableOpacity
        disabled={isSubmitting}
        onPress={handleSubmit(onSubmit)}
        style={style.supmit}
      >
        <Text style={style.submitText}>Create Account</Text>
      </TouchableOpacity>
    </View>
  );
}
