// navigation/StackNavigator.tsx
import { createNativeStackNavigator }
  from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import HomeScreen    from '../screens/HomeScreen';
import DetalleScreen from '../screens/DetalleScreen';
import CrudScreen from '../screens/CrudScreen';
import AjusteScreen from '../screens/AjusteScreen';
import TareasLocalScreen from '../screens/TareasLocalScreen';
// Stack tipado: sabe que pantallas existen y sus parametros
const Stack = createNativeStackNavigator<RootStackParamList>();
export default function StackNavigator() {
  return (
    <Stack.Navigator initialRouteName='Home'>
      <Stack.Screen
        name='Home'
        component={HomeScreen}
      />
      <Stack.Screen
        name='Detalle'
        component={DetalleScreen}
      />
      <Stack.Screen
        name='Crud'
        component={CrudScreen}
      />
      <Stack.Screen
        name='Ajustes'
        component={AjusteScreen}
      />
      <Stack.Screen
        name='TareasLocal'
        component={TareasLocalScreen}
        options={{ title: 'Tareas locales' }}
      />
    </Stack.Navigator>
  );
}
