export interface Tarea {
  id: string;
  task: string;   // texto de la tarea
}

export interface TareaLocal {
  id: number;
  task: string;
  completada: number; // 0 = pendiente, 1 = hecha
}
