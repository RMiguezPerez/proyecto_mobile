// screens/CrudScreen.tsx
import { View, Text, Pressable }
  from 'react-native';
import { NativeStackScreenProps }
  from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
// Forma corta de tipar props de pantalla
type Props = NativeStackScreenProps<
  RootStackParamList, 'Crud'
>;
export default function CrudScreen(
  { route, navigation }: Props
) {
  return (
    <View>
      <Text>Crud</Text>
      <Pressable onPress={() => navigation.goBack()}>
        <Text>Volver</Text>
      </Pressable>
    </View>
  );
}
