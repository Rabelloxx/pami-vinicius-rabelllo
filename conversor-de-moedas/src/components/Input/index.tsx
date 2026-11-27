import { Text, TextInput, View } from 'react-native';
import { colors } from '../../styles/colors';
import { styles } from './styles';
export function Input({value, onChangeText, label }: { value: string; onChangeText: (t: string) => void; label: string }) { return (<View style={styles.container}><Text style={styles.label}>{label}</Text><TextInput style={styles.input} placeholder='0.00' placeholderTextColor={colors.textSecondary} value={value} onChangeText={onChangeText} keyboardType='numeric' /></View>); }