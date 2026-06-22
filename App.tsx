import { StatusBar } from 'expo-status-bar';
import { JSX } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import StackNavigator from './navigation/StackNavigator';
import { SQLiteProvider } from 'expo-sqlite';
import { initDB } from './database/initDb';

export default function App() {
  let nombre: string = "Juan"
  return (
    <SQLiteProvider
      databaseName='tareas.db'
      onInit={initDB}
    >

      <NavigationContainer>
        <StackNavigator />
        {/* 
      <View style={styles.container}>
        <Text>Open up App.tsx to start working on your app!</Text>
        <Saludar x={nombre}/>
        <StatusBar style="auto" />
      </View>
        */}

      </NavigationContainer>
    </SQLiteProvider>


  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

interface SaludarProps {
  x: string;
}

function Saludar({ x }: SaludarProps): JSX.Element {
  return (
    <Text>Hola {x}</Text>
  );
}