// screens/DetalleScreen.tsx
import { View, Text, Pressable }
  from 'react-native';
import { NativeStackScreenProps }
  from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
// Forma corta de tipar props de pantalla
type Props = NativeStackScreenProps<
  RootStackParamList, 'Detalle'
>;
export default function DetalleScreen(
  { route, navigation }: Props
) {
  const { nombre, nota } = route.params;
  return (
    <View>
      <Text>Alumno: {nombre}</Text>
      <Text>Nota: {nota}</Text>
      <Pressable onPress={() => navigation.goBack()}>
        <Text>Volver</Text>
      </Pressable>
    </View>
  );
}
