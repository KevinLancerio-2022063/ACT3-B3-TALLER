// Interface que define la estructura de un Cliente
export interface Cliente {
  id: string;
  nombre: string;
  email: string;
  teléfono: string;
  dirección: string;
  fechaRegistro: Date;
  activo: boolean;
}