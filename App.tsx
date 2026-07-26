/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import SplashScreen from './src/components/SplashScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import OnBoarding from './src/components/onBoarding/OnBoarding';
import MainNav from './src/Navigation/MainNav';
import { Provider } from 'react-redux';
import { store } from './src/Redux/store';
import Toast from 'react-native-toast-message';
function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <AppContent />
        <Toast />
      </Provider>
    </SafeAreaProvider>
  );
}

function AppContent() {
  type status = 'login' | 'loading' | 'onBoarding';
  const [status, setStatus] = useState<status>('loading');
  useEffect(() => {
    async function onmount() {
      const value = await AsyncStorage.getItem('ishasSeenBoarding');
      setTimeout(() => {
        setStatus(value === 'true' ? 'login' : 'onBoarding');
      }, 3000);
    }
    onmount();
  }, []);
  if (status === 'loading') return <SplashScreen />;
  if (status === 'onBoarding')
    return <OnBoarding onFinish={() => setStatus('login')} />;
  return <MainNav />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
  },
});

export default App;
