import {
  View,
  Text,
  FlatList,
  Dimensions,
  Image,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import React, { useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from './styles';
import { colors } from '../../constants/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
interface OnboardingSlide {
  id: string;
  title: string;
  description: string;
  image: number;
}

const slides: OnboardingSlide[] = [
  {
    id: '1',
    title: 'Choose Products',
    description:
      'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.',
    image: require('../../../assets/images/onboardingScreen/Shopping bag-rafiki 1.png'),
  },
  {
    id: '2',
    title: 'Make Payment',
    description:
      'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.',
    image: require('../../../assets/images/onboardingScreen/Sales consulting-pana 1.png'),
  },
  {
    id: '3',
    title: 'Get Your Order',
    description:
      'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.',
    image: require('../../../assets/images/onboardingScreen/fashion shop-rafiki 1.png'),
  },
];

export default function OnBoarding({ onFinish }: { onFinish: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isFirstPage = currentIndex === 0;
  const isLastPage = currentIndex === slides.length - 1;
  const FlatlistRef = useRef<FlatList<OnboardingSlide>>(null);
  const { width, height } = Dimensions.get('window');
  const handleNext = () => {
    if (isLastPage) return completeOnboarding();
    const Nextpage = currentIndex + 1;
    setCurrentIndex(Nextpage);
    FlatlistRef.current?.scrollToIndex({
      index: Nextpage,
      animated: true,
    });
  };
  const handelPrevioues = () => {
    if (isFirstPage) return;
    const previousPage = currentIndex - 1;
    setCurrentIndex(previousPage);
    FlatlistRef.current?.scrollToIndex({
      index: previousPage,
      animated: true,
    });
  };
  const completeOnboarding = async () => {
    try {
      await AsyncStorage.setItem('ishasSeenBoarding', 'true');
    } catch (error) {
      console.warn('failed to setItem in Async Storage');
    } finally {
      onFinish();
    }
  };
  const OnSliding = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const NewIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(NewIndex);
  };
  const Skip = () => completeOnboarding();
  return (
    <SafeAreaView style={{ padding: 18, height: '100%' }}>
      <View style={styles.header}>
        <Text>
          <Text style={styles.curreentIndex}>{currentIndex + 1}</Text>/
          <Text style={{ color: 'gray', fontSize: 18 }}>{slides.length}</Text>
        </Text>
        <Text style={styles.skip}>Skip</Text>
      </View>
      <FlatList
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={OnSliding}
        ref={FlatlistRef}
        data={slides}
        horizontal
        pagingEnabled
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.container}>
            <View>
              <Image
                source={item.image}
                style={{
                  objectFit: 'contain',
                  width: width - 36,
                  height: 233.33,
                }}
                resizeMode="contain"
              />
            </View>
            <View style={{ width: width - 36 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.desc}>{item.description}</Text>
            </View>
          </View>
        )}
      />
      <View style={styles.footer}>
        <Text
          style={{
            opacity: isFirstPage ? 0 : 1,
            fontSize: 18,
            fontWeight: 'semibold',
            color: 'gray',
          }}
          onPress={handelPrevioues}
          disabled={isFirstPage}
        >
          Prev
        </Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {slides.map((_, index) => {
            return (
              <View
                key={index}
                style={
                  currentIndex === index
                    ? styles.activIndecator
                    : styles.NotactivIndecator
                }
              ></View>
            );
          })}
        </View>
        <Text
          style={{ color: colors.offRed, fontSize: 18, fontWeight: 'bold' }}
          onPress={handleNext}
        >
          {isLastPage ? 'Get Started' : 'Next'}
        </Text>
      </View>
    </SafeAreaView>
  );
}
