import { useState, useEffect } from 'react';

import {
  View, Text, FlatList, TextInput,
  Pressable, ActivityIndicator, StyleSheet
} from 'react-native';

import { Tarea } from './Tipos';

type Estado = 'cargando' | 'error' | 'listo';

const URL = 'https://671195294eca2acdb5f52a81.mockapi.io/tareas';

export default function TareasScreen() {
  const [tareas, setTareas]   = useState<Tarea[]>([]);
  const [estado, setEstado]   = useState<Estado>('cargando');
  const [nuevaTarea, setNuevaTarea] = useState('');

    async function cargar() {
    setEstado('cargando');
    try {
        const res = await fetch(URL);
        if (!res.ok) throw new Error('Error servidor');
        const data = await res.json() as Tarea[];
        setTareas(data);
        setEstado('listo');
    } catch {
        setEstado('error');
    }
    }

  async function agregar() {
  if (!nuevaTarea.trim()) return; // validar
  try {
    const res = await fetch(URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task: nuevaTarea }),
    });
    if (!res.ok) throw new Error('Error al crear');
    setNuevaTarea('');   // limpiar input
    await cargar();      // recargar lista
  } catch {
    setEstado('error');
  }
}



    useEffect(() => { cargar(); }, []);

  // ... funciones: cargar, agregar, eliminar, editar
  // ... return con FlatList + formulario

  return (
  <View style={styles.container}>

    if (estado==='cargando') return <ActivityIndicator/>;
    if (estado==='error') return <Text>Error al cargar</Text>;
  <TextInput
    style={styles.input}
    value={nuevaTarea}
    onChangeText={setNuevaTarea}
    placeholder='Nueva tarea...'
  />
  <Pressable
    style={styles.boton}
    onPress={agregar}
  >
    <Text style={styles.botonTxt}>Agregar</Text>
  </Pressable>

    <FlatList<Tarea>
      data={tareas}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <View style={styles.fila}>
          <Text style={styles.texto}>
            {item.task}
          </Text>
        </View>
      )}
      ListEmptyComponent={
        <Text>No hay tareas todavia</Text>
      }
    />
  </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  fila: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  texto: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  boton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  botonTxt: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
});


