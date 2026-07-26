import { View, Text, Image } from 'react-native';
import React from 'react';
import styles from './styles';
export default function SplashScreen() {
  return (
    <View style={styles.root}>
      <Image
        style={styles.image}
        source={require('../../../assets/images/splachImage.png')}
      />
      <Text style={styles.text}>Stylish</Text>
    </View>
  );
}
