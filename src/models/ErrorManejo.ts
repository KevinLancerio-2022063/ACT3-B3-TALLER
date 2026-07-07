// Interface que define la estructura de los errores del módulo
export interface ErrorManejo {
  tipo: 'ARCHIVO_NO_EXISTE' | 'JSON_INVALIDO' | 'VALIDACION_FALLIDA' | 'PERMISO_DENEGADO' | 'DESCONOCIDO';
  // tipo: El tipo de error que ocurrió
  
  mensaje: string; // Mensaje descriptivo del error
  
  detalles?: string; // Detalles técnicos adicionales
}