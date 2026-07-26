import { StyleSheet } from 'react-native';
import { colors } from '../../../constants/colors';

export const style = StyleSheet.create({
  header: {
    fontWeight: 'bold',
    fontSize: 36,
    lineHeight: 43,
    paddingTop: 19,
    width: 185,
  },
  form: {
    paddingTop: 36,
  },
  emailInput: {
    borderColor: colors.darkGray,
    backgroundColor: colors.inputBgcolor,
    borderRadius: 10,
    padding: 36,
    height: 55,
    borderWidth: 1,
  },
  userIcon: {
    position: 'absolute',
    left: 15,
  },
  email: {
    justifyContent: 'center',
    position: 'relative',
  },
  emailError: {
    color: 'red',
    marginTop: 10,
  },
  password: {
    marginTop: 20,
    position: 'relative',
    justifyContent: 'center',
  },
  passwordInput: {
    height: 55,
    backgroundColor: colors.inputBgcolor,
    borderWidth: 1,
    borderColor: colors.darkGray,
    borderRadius: 10,
    padding: 36,
  },
  passIcon: {
    position: 'absolute',
    left: 10,
  },
});
