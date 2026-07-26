import { StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    // width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 24,
    textAlign: 'center',
  },
  desc: {
    fontWeight: '600',
    fontSize: 14,
    lineHeight: 24,
    letterSpacing: 0.02,
    color: colors.darkGray,
    textAlign: 'center',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  footer: {
    flexDirection: 'row',
    position: 'relative',
    bottom: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activIndecator: {
    width: 40,
    height: 8,
    borderRadius: 100,
    backgroundColor: colors.gray,
  },
  NotactivIndecator: {
    width: 10,
    height: 10,
    borderRadius: '50%',
    backgroundColor: colors.notActiveIndecator,
  },
  skip: {
    fontWeight: 'semibold',
    fontSize: 18,
    color: 'black',
  },
  curreentIndex: {
    fontWeight: 'semibold',
    fontSize: 18,
    color: 'black',
  },
});
