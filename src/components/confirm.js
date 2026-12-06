// Caixa de confirmação que funciona no celular (Alert) e no navegador (window.confirm)
import { Alert, Platform } from 'react-native';

export default function confirm(title, message, confirmText, onConfirm) {
  if (Platform.OS === 'web') {
    // eslint-disable-next-line no-alert
    if (window.confirm(`${title}\n\n${message}`)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Cancelar', style: 'cancel' },
    { text: confirmText, style: 'destructive', onPress: onConfirm },
  ]);
}
