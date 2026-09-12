import {
  View,
  TextInput,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native';
import React, { useCallback, useRef, useState } from 'react';

interface OtpProps {
  length?: number;
  onChangeText: (text: string) => void;
  onComplete: (text: string) => void;
  focus?: boolean;
}

export default function Otp({
  length = 6,
  onChangeText,
  onComplete,
  focus = true,
}: OtpProps) {
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const focusIndex = (index: number) => {
    if (index >= 0 && index < length) {
      inputRefs.current[index]?.focus();
    }
  };

  const handleChangeText = useCallback(
    (text: string, index: number) => {
      // Autofill / paste
      if (text.length > 1) {
        const chars = text.replace(/\D/g, '').split('').slice(0, length);
        const nextOtp = [...otp];
        chars.forEach((c, i) => (nextOtp[i] = c));
        setOtp(nextOtp);
        onChangeText(nextOtp.join(''));

        if (nextOtp.every(c => c !== '')) {
          onComplete(nextOtp.join(''));
          inputRefs.current[length - 1]?.blur();
        } else {
          focusIndex(chars.length);
        }
        return;
      }

      if (!/^\d?$/.test(text)) return;

      const nextOtp = [...otp];
      nextOtp[index] = text;
      setOtp(nextOtp);
      onChangeText(nextOtp.join(''));

      if (text) {
        // typed a digit -> move forward
        if (index < length - 1) focusIndex(index + 1);
      } else {
        // deleted a digit -> move backward
        if (index > 0) focusIndex(index - 1);
      }

      if (nextOtp.every(c => c !== '')) {
        onComplete(nextOtp.join(''));
        inputRefs.current[length - 1]?.blur();
      }
    },
    [otp, length, onChangeText, onComplete],
  );

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number,
  ) => {
    console.log(e, 'from otp');

    const key = (e.nativeEvent as any).key as string;
    if (key === 'Backspace') {
      if (otp[index] === '' && index > 0) {
        const nextOtp = [...otp];
        nextOtp[index - 1] = '';
        setOtp(nextOtp);
        onChangeText(nextOtp.join(''));
        focusIndex(index - 1);
      } else if (index === 0 && otp[index] === '') {
        const nextOtp = [...otp];
        nextOtp[index] = '';
        setOtp(nextOtp);
        onChangeText(nextOtp.join(''));
      }
    }
  };
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
      }}
    >
      {otp.map((_, index) => (
        <TextInput
          key={index}
          ref={ref => {
            inputRefs.current[index] = ref;
          }}
          value={otp[index]}
          onChangeText={text => handleChangeText(text, index)}
          onKeyPress={e => handleKeyPress(e, index)}
          maxLength={length > 1 ? 1 : length}
          textContentType="oneTimeCode"
          autoFocus={focus && index === 0}
          autoComplete="sms-otp"
          keyboardType="number-pad"
          onFocus={() => setFocusedIndex(index)}
          style={{
            width: 40,
            height: 40,
            borderWidth: 1,
            borderColor: '#000',
            textAlign: 'center',
            fontSize: 18,
            color: focusedIndex === index ? 'blue' : 'black',
          }}
        />
      ))}
    </View>
  );
}
