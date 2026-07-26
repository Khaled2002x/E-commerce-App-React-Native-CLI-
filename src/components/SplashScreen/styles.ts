import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

export default StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
  },
  image: {
    objectFit: 'cover',
  },
  text: {
    color: colors.offRed,
    fontSize: 40,
    fontWeight: 'bold',
  },
});
