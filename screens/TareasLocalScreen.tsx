import { useState, useEffect } from 'react';
import {
  View, Text, FlatList, TextInput,
  Pressable, StyleSheet,
} from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';
import { TareaLocal } from './Tipos';

export default function TareasLocalScreen() {
  const db = useSQLiteContext();
  const [tareas, setTareas] = useState<TareaLocal[]>([]);
  const [nuevaTarea, setNuevaTarea] = useState('');

  async function cargar() {
    const resultado = await db.getAllAsync<TareaLocal>(
      'SELECT * FROM tareas ORDER BY id DESC'
    );
    setTareas(resultado);
  }

  async function agregar() {
    if (!nuevaTarea.trim()) return;
    await db.runAsync(
      'INSERT INTO tareas (task) VALUES (?)',
      [nuevaTarea.trim()]
    );
    setNuevaTarea('');
    await cargar();
  }

  async function toggleCompletar(tarea: TareaLocal) {
    const nuevoEstado = tarea.completada === 0 ? 1 : 0;
    await db.runAsync(
      'UPDATE tareas SET completada = ? WHERE id = ?',
      [nuevoEstado, tarea.id]
    );
    await cargar();
  }

  async function eliminar(id: number) {
    await db.runAsync('DELETE FROM tareas WHERE id = ?', [id]);
    setTareas(prev => prev.filter(t => t.id !== id));
  }

  useEffect(() => { cargar(); }, []);

  return (
    <View style={styles.container}>
      <View style={styles.formulario}>
        <TextInput
          style={styles.input}
          value={nuevaTarea}
          onChangeText={setNuevaTarea}
          placeholder="Nueva tarea..."
        />
        <Pressable style={styles.boton} onPress={agregar}>
          <Text style={styles.botonTxt}>+</Text>
        </Pressable>
      </View>

      <FlatList<TareaLocal>
        data={tareas}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.fila}>
            <Pressable onPress={() => toggleCompletar(item)}>
              <Text style={styles.check}>
                {item.completada ? '[X]' : '[ ]'}
              </Text>
            </Pressable>
            <Text
              style={[
                styles.tarea,
                item.completada ? styles.tachada : undefined,
              ]}
            >
              {item.task}
            </Text>
            <Pressable onPress={() => eliminar(item.id)}>
              <Text style={styles.btnEliminar}>X</Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.vacio}>No hay tareas todavía</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  formulario: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#1B3A6B',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  boton: {
    backgroundColor: '#1B3A6B',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 8,
  },
  botonTxt: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  check: {
    fontSize: 18,
    marginRight: 10,
    color: '#1B3A6B',
  },
  tarea: {
    flex: 1,
    fontSize: 16,
  },
  tachada: {
    textDecorationLine: 'line-through',
    color: '#aaa',
  },
  btnEliminar: {
    color: 'red',
    fontSize: 18,
    paddingHorizontal: 8,
  },
  vacio: {
    textAlign: 'center',
    marginTop: 24,
    color: '#666',
  },
});
