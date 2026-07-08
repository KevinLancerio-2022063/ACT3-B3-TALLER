// Importamos las herramientas necesarias
import { promises as fs } from 'fs';  // Para leer/escribir archivos de forma asincrónica
import { Producto } from '../models/Producto';
import { Cliente } from '../models/Cliente';
import { ErrorManejo } from '../models/ErrorManejo';
import path = require('path/win32');

class ModuloPersistencia {

  private rutaProductos: string; // Ruta donde se guardarán los productos
  private rutaClientes: string; // Ruta donde se guardarán los clientes

  constructor(directorioData: string = './src/data') {
    // Construir las rutas completas para los archivos JSON
    this.rutaProductos = path.join(directorioData, 'productos.json');
    this.rutaClientes = path.join(directorioData, 'clientes.json');
  }

  // SECCIÓN 1: VALIDACIONES
  // Validan que los datos cumplan con requisitos antes de guardar

  // VALIDAR PRODUCTO: Verifica que el producto tenga estructura válida
  private validarProducto(producto: Producto): { válido: boolean; errores: string[] } {
    const errores: string[] = [];  // Array para recopilar errores

    // Validar que ID no esté vacío
    if (!producto.id || producto.id.trim() === '') {
      errores.push('El ID del producto es obligatorio');
    }

    // Validar que nombre no esté vacío
    if (!producto.nombre || producto.nombre.trim() === '') {
      errores.push('El nombre del producto es obligatorio');
    }

    // Validar que precio sea un número positivo
    if (typeof producto.precio !== 'number' || producto.precio < 0) {
      errores.push('El precio debe ser un número positivo');
    }

    // Validar que cantidad sea un número positivo
    if (typeof producto.cantidad !== 'number' || producto.cantidad < 0) {
      errores.push('La cantidad debe ser un número positivo');
    }

    // Validar que categoría no esté vacía
    if (!producto.categoría || producto.categoría.trim() === '') {
      errores.push('La categoría es obligatoria');
    }

    // Retornar si es válido y qué errores encontró
    return {
      válido: errores.length === 0,  // Si no hay errores, es válido
      errores
    };
  }

  // VALIDAR CLIENTE: Verifica que el cliente tenga estructura válida
  private validarCliente(cliente: Cliente): { válido: boolean; errores: string[] } {
    const errores: string[] = [];  // Array para recopilar errores

    // Validar que ID no esté vacío
    if (!cliente.id || cliente.id.trim() === '') {
      errores.push('El ID del cliente es obligatorio');
    }

    // Validar que nombre no esté vacío
    if (!cliente.nombre || cliente.nombre.trim() === '') {
      errores.push('El nombre del cliente es obligatorio');
    }

    // Validar email con expresión regular
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(cliente.email)) {
      errores.push('El email no es válido');
    }

    // Validar que teléfono no esté vacío
    if (!cliente.teléfono || cliente.teléfono.trim() === '') {
      errores.push('El teléfono es obligatorio');
    }

    // Validar que dirección no esté vacía
    if (!cliente.dirección || cliente.dirección.trim() === '') {
      errores.push('La dirección es obligatoria');
    }

    // Retornar si es válido y qué errores encontró
    return {
      válido: errores.length === 0,
      errores
    };
  }

  // SECCIÓN 2: LECTURA DE DATOS
  // Lee archivos JSON y convierte a objetos TypeScript

  // LEER PRODUCTOS: Lee el archivo de productos y retorna un array
  async leerProductos(): Promise<Producto[] | ErrorManejo> {
    try {
      // INTENTA leer el archivo de productos
      const contenido = await fs.readFile(this.rutaProductos, 'utf-8');
      
      // Si el archivo está vacío, retornar array vacío
      if (contenido.trim() === '') {
        return [];
      }

      // Convertir el contenido JSON a un array de objetos
      const productos = JSON.parse(contenido) as Producto[];
      
      // Convertir las fechas que están en string a objetos Date
      return productos.map(p => ({ ...p, fechaCreación: new Date(p.fechaCreación)}));

    } catch (error) {
      // MANEJO DE ERRORES ESPECÍFICOS

      // Error 1: El archivo no existe
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        return {
          tipo: 'ARCHIVO_NO_EXISTE',
          mensaje: `El archivo de productos no existe en: ${this.rutaProductos}`,
          detalles: 'Se creará uno nuevo cuando guardes el primer producto'
        };
      }

      // Error 2: JSON está mal formado
      if (error instanceof SyntaxError) {
        return {
          tipo: 'JSON_INVALIDO',
          mensaje: 'El archivo de productos contiene JSON inválido',
          detalles: error.message
        };
      }

      // Error 3: Error desconocido
      return {
        tipo: 'DESCONOCIDO',
        mensaje: 'Error desconocido al leer productos',
        detalles: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // LEER CLIENTES: Lee el archivo de clientes y retorna un array
  async leerClientes(): Promise<Cliente[] | ErrorManejo> {
    try {
      // INTENTA leer el archivo de clientes
      const contenido = await fs.readFile(this.rutaClientes, 'utf-8');
      
      // Si el archivo está vacío, retornar array vacío
      if (contenido.trim() === '') {
        return [];
      }

      // Convertir el contenido JSON a un array de objetos
      const clientes = JSON.parse(contenido) as Cliente[];
      
      // Convertir las fechas que están en string a objetos Date
      return clientes.map(c => ({...c, fechaRegistro: new Date(c.fechaRegistro)
      }));

    } catch (error) {
      // MANEJO DE ERRORES ESPECÍFICOS

      // Error 1: El archivo no existe
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        return {
          tipo: 'ARCHIVO_NO_EXISTE',
          mensaje: `El archivo de clientes no existe en: ${this.rutaClientes}`,
          detalles: 'Se creará uno nuevo cuando guardes el primer cliente'
        };
      }

      // Error 2: JSON está mal formado
      if (error instanceof SyntaxError) {
        return {
          tipo: 'JSON_INVALIDO',
          mensaje: 'El archivo de clientes contiene JSON inválido',
          detalles: error.message
        };
      }

      // Error 3: Error desconocido
      return {
        tipo: 'DESCONOCIDO',
        mensaje: 'Error desconocido al leer clientes',
        detalles: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }

  // SECCIÓN 3: ESCRITURA DE DATOS
  // Guarda o actualiza productos y clientes en los archivos JSON

  // GUARDAR PRODUCTO: Valida, lee, agrega y guarda un producto
  async guardarProducto(producto: Producto): Promise<{ éxito: boolean; error?: ErrorManejo }> {
    try {
      // PASO 1: VALIDAR que el producto cumpla requisitos
      const validación = this.validarProducto(producto);
      if (!validación.válido) {
        // Si falla validación, retornar error
        return {
          éxito: false,
          error: {
            tipo: 'VALIDACION_FALLIDA',
            mensaje: 'El producto no cumple con los requisitos',
            detalles: validación.errores.join(', ')  // Unir todos los errores
          }
        };
      }

      // PASO 2: LEER productos existentes
      const resultadoLectura = await this.leerProductos();
      let productos: Producto[] = [];

      // Verificar si la lectura retornó un error o un array
      if (!('tipo' in resultadoLectura)) {
        // Si no es error, usamos el array
        productos = resultadoLectura;
      }

      // PASO 3: EVITAR DUPLICADOS - eliminar si el ID ya existe
      productos = productos.filter(p => p.id !== producto.id);

      // PASO 4: AGREGAR el nuevo producto al array
      productos.push(producto);

      // PASO 5: GUARDAR en archivo JSON
      // Convertir array a JSON formateado (null = no filtrar, 2 = indentación)
      await fs.writeFile(
        this.rutaProductos,
        JSON.stringify(productos, null, 2),
        'utf-8'
      );

      // Retornar éxito
      return { éxito: true };

    } catch (error) {
      // Si algo falla, capturar y retornar error
      return {
        éxito: false,
        error: {
          tipo: 'DESCONOCIDO',
          mensaje: 'Error al guardar el producto',
          detalles: error instanceof Error ? error.message : 'Error desconocido'
        }
      };
    }
  }

  // GUARDAR CLIENTE: Valida, lee, agrega y guarda un cliente
  async guardarCliente(cliente: Cliente): Promise<{ éxito: boolean; error?: ErrorManejo }> {
    try {
      // PASO 1: VALIDAR que el cliente cumpla requisitos
      const validación = this.validarCliente(cliente);
      if (!validación.válido) {
        // Si falla validación, retornar error
        return {
          éxito: false,
          error: {
            tipo: 'VALIDACION_FALLIDA',
            mensaje: 'El cliente no cumple con los requisitos',
            detalles: validación.errores.join(', ')  // Unir todos los errores
          }
        };
      }

      // PASO 2: LEER clientes existentes
      const resultadoLectura = await this.leerClientes();
      let clientes: Cliente[] = [];

      // Verificar si la lectura retornó un error o un array
      if (!('tipo' in resultadoLectura)) {
        // Si no es error, usamos el array
        clientes = resultadoLectura;
      }

      // PASO 3: EVITAR DUPLICADOS - eliminar si el ID ya existe
      clientes = clientes.filter(c => c.id !== cliente.id);

      // PASO 4: AGREGAR el nuevo cliente al array
      clientes.push(cliente);

      // PASO 5: GUARDAR en archivo JSON
      // Convertir array a JSON formateado (null = no filtrar, 2 = indentación)
      await fs.writeFile(
        this.rutaClientes,
        JSON.stringify(clientes, null, 2),
        'utf-8'
      );

      // Retornar éxito
      return { éxito: true };

    } catch (error) {
      // Si algo falla, capturar y retornar error
      return {
        éxito: false,
        error: {
          tipo: 'DESCONOCIDO',
          mensaje: 'Error al guardar el cliente',
          detalles: error instanceof Error ? error.message : 'Error desconocido'
        }
      };
    }
  }

  // SECCIÓN 4: OPERACIONES EN LOTE
  // Permite guardar múltiples elementos de una sola vez

  // GUARDAR MÚLTIPLES PRODUCTOS: Guarda varios productos a la vez
  async guardarProductosEnLote(productos: Producto[]): Promise<{ éxito: number; fallidas: number; errores: ErrorManejo[] }> {
    const errores: ErrorManejo[] = [];  // Recopilar errores
    let éxito = 0;  // Contar guardados exitosos

    // Guardar cada producto uno por uno
    for (const producto of productos) {
      const resultado = await this.guardarProducto(producto);
      if (resultado.éxito) {
        éxito++;
      } else if (resultado.error) {
        errores.push(resultado.error);  // Agregar error a la lista
      }
    }

    // Retornar resumen
    return {
      éxito,
      fallidas: productos.length - éxito,
      errores
    };
  }

  // SECCIÓN 5: BÚSQUEDAS Y UTILIDADES
  // Funciones auxiliares para buscar y eliminar registros

  // OBTENER PRODUCTO POR ID: Busca un producto específico
  async obtenerProductoPorId(id: string): Promise<Producto | null | ErrorManejo> {
    // Leer todos los productos
    const resultado = await this.leerProductos();
    
    // Si hay error en la lectura, retornar el error
    if ('tipo' in resultado) {
      return resultado;
    }

    // Buscar el producto con el ID especificado
    return resultado.find(p => p.id === id) || null;
  }

  // OBTENER CLIENTE POR ID: Busca un cliente específico
  async obtenerClientePorId(id: string): Promise<Cliente | null | ErrorManejo> {
    // Leer todos los clientes
    const resultado = await this.leerClientes();
    
    // Si hay error en la lectura, retornar el error
    if ('tipo' in resultado) {
      return resultado;
    }

    // Buscar el cliente con el ID especificado
    return resultado.find(c => c.id === id) || null;
  }

  // ELIMINAR PRODUCTO: Elimina un producto por su ID
  async eliminarProducto(id: string): Promise<{ éxito: boolean; error?: ErrorManejo }> {
    try {
      // Leer productos existentes
      const resultado = await this.leerProductos();
      
      // Si hay error, retornarlo
      if ('tipo' in resultado) {
        return { éxito: false, error: resultado };
      }

      // Filtrar (mantener todos excepto el que queremos eliminar)
      const productosFiltrados = resultado.filter(p => p.id !== id);

      // Guardar el array sin el producto eliminado
      await fs.writeFile(
        this.rutaProductos,
        JSON.stringify(productosFiltrados, null, 2),
        'utf-8'
      );

      return { éxito: true };

    } catch (error) {
      return {
        éxito: false,
        error: {
          tipo: 'DESCONOCIDO',
          mensaje: 'Error al eliminar el producto',
          detalles: error instanceof Error ? error.message : 'Error desconocido'
        }
      };
    }
  }

  // ELIMINAR CLIENTE: Elimina un cliente por su ID
  async eliminarCliente(id: string): Promise<{ éxito: boolean; error?: ErrorManejo }> {
    try {
      // Leer clientes existentes
      const resultado = await this.leerClientes();
      
      // Si hay error, retornarlo
      if ('tipo' in resultado) {
        return { éxito: false, error: resultado };
      }

      // Filtrar (mantener todos excepto el que queremos eliminar)
      const clientesFiltrados = resultado.filter(c => c.id !== id);

      // Guardar el array sin el cliente eliminado
      await fs.writeFile(
        this.rutaClientes,
        JSON.stringify(clientesFiltrados, null, 2),
        'utf-8'
      );

      return { éxito: true };

    } catch (error) {
      return {
        éxito: false,
        error: {
          tipo: 'DESCONOCIDO',
          mensaje: 'Error al eliminar el cliente',
          detalles: error instanceof Error ? error.message : 'Error desconocido'
        }
      };
    }
  }
}

// Exportar la clase para que pueda usarse en otros archivos
export default ModuloPersistencia;