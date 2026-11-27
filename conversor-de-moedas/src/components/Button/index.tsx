import { Pressable, Text } from 'react-native';
import { Currency } from '../../constants/currencies';
import { styles } from './styles';
export function Button({ variant = 'primary', onPress, currency, isSelected }: {variant?: 'primary' | 'secondary'; onPress: () => void; currency: Currency; isSelected: boolean }) { return (<Pressable onPress={onPress} style={[styles.button, isSelected && (variant === 'primary' ? styles.buttonPrimary : styles.buttonSecondary)]}><Text style={styles.buttonText}>{currency.code}</Text></Pressable>); }