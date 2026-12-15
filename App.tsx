import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>EDUAPP</Text>
      <Text>Menú principal</Text>
      <Text>UNIDAD EDUCATIVA TECNICO SALESIANO</Text>
      
      <Button title="Oferta academica"
        onPress={() => Alert.alert('OFerta academica', 'OFertas')} />
      <Button title="Contactos"
        onPress={() => Alert.alert('Contactos', 'Contactos')} />
      <Button title="Horario"
        onPress={() => Alert.alert('Horario', 'Horario')} />
    </View>
  );
}