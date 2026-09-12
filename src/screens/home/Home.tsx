import { View, Text } from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { RootState } from '../../Redux/store';

export default function Home() {
  const Insents = useSafeAreaInsets();
  const { userName } = useSelector((state: RootState) => state.auth);
  return (
    <View style={{ paddingTop: Insents.top, paddingBottom: Insents.bottom }}>
      <Text>{userName}</Text>
    </View>
  );
}
