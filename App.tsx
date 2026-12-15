import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Josue Auquilla</Text>
      <Text>Mi agenda</Text>
      <Text>UNIDAD EDUCATIVA TECNICO SALESIANO</Text>
      
      <Button title="Clases"
        onPress={() => Alert.alert('Clases', 'OFertas')} />
      <Button title="Actividades"
        onPress={() => Alert.alert('Actividades', 'Contactos')} />
      <Button title="Recirdatorios"
        onPress={() => Alert.alert('Recordatorios', 'Horario')} />
    </View>
  );
}