// screens/AjusteScreen.tsx
import { useState, useEffect } from 'react';
import {
  View, Text, TextInput,
  Pressable, StyleSheet,
} from 'react-native';
import { NativeStackScreenProps }
  from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { leerPrefs, guardarPrefs } from '../services/preferencias';

type Props = NativeStackScreenProps<
  RootStackParamList, 'Ajustes'
>;

export default function AjusteScreen({ navigation }: Props) {
  const [nombre, setNombre] = useState('');

  useEffect(() => {
    async function cargar() {
      const prefs = await leerPrefs();
      if (prefs) setNombre(prefs.nombre);
    }
    cargar();
  }, []);

  async function handleNombre(texto: string) {
    setNombre(texto);
    await guardarPrefs({ nombre: texto });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Ajustes</Text>

      <Text style={styles.label}>Nombre</Text>
      <TextInput
        style={styles.input}
        value={nombre}
        onChangeText={handleNombre}
        placeholder="Tu nombre"
      />

      <Pressable
        style={styles.boton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.botonTxt}>Volver</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#1B3A6B',
  },
  label: {
    fontSize: 16,
    color: '#1B3A6B',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#1B3A6B',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 24,
  },
  boton: {
    backgroundColor: '#1B3A6B',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    alignSelf: 'center',
  },
  botonTxt: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
