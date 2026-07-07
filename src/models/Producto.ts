// Interface que define la estructura de un Producto
export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  cantidad: number;
  categoría: string;
  fechaCreación: Date;
}

