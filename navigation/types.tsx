// Cada clave = nombre de una pantalla
// El valor = parametros que recibe

export type RootStackParamList = {
  Home: undefined;       // no recibe nada
  Detalle: {             // recibe nombre y nota
    nombre: string;
    nota: number;
  };
  Crud: undefined;
  Ajustes: undefined;
  TareasLocal: undefined;
};

// TypeScript usara este tipo para verificar
// que pases los parametros correctos al navegar
