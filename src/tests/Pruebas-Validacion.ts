// Importar lo que necesitamos para las pruebas
import ModuloPersistencia from '../services/Persistencia';
import { Producto, Cliente } from '../models/index';

// FUNCIÓN PRINCIPAL: Ejecuta todas las pruebas de validación
async function ejecutarPruebasValidacion() {
  // Crear una instancia del módulo de persistencia
  const modulo = new ModuloPersistencia('./src/data');

  console.log('='.repeat(60));
  console.log('PRUEBAS DE VALIDACIÓN');
  console.log('='.repeat(60));

  // PRUEBA 1: Producto sin nombre (debe fallar)

  console.log('Prueba 1: Validación - Producto sin nombre (DEBE FALLAR)');
  
  const productoSinNombre: Producto = {
    id: 'PROD003',
    nombre: '',  // Nombre vacío - INVÁLIDO
    descripcion: 'Descripción',
    precio: 100,
    cantidad: 5,
    categoría: 'Test',
    fechaCreación: new Date()
  };

  let resultado = await modulo.guardarProducto(productoSinNombre);
  if (!resultado.éxito) {
    console.log(`Validación funcionó correctamente`);
    console.log(`Error: ${resultado.error?.mensaje}`);
    console.log(`Detalles: ${resultado.error?.detalles}`);
  } else {
    console.log('Error: Debería haber rechazado el producto');
  }
  console.log('-'.repeat(60));

  // PRUEBA 2: Producto con precio negativo (debe fallar)

  console.log('Prueba 2: Validación - Producto con precio negativo (DEBE FALLAR)');
  
  const productoConPrecioNegativo: Producto = {
    id: 'PROD004',
    nombre: 'Producto',
    descripcion: 'Descripción',
    precio: -50,  // Precio negativo - INVÁLIDO
    cantidad: 5,
    categoría: 'Test',
    fechaCreación: new Date()
  };

  resultado = await modulo.guardarProducto(productoConPrecioNegativo);
  if (!resultado.éxito) {
    console.log(`Validación funcionó correctamente`);
    console.log(`Error: ${resultado.error?.mensaje}`);
    console.log(`Detalles: ${resultado.error?.detalles}`);
  } else {
    console.log('Error: Debería haber rechazado el producto');
  }
  console.log('-'.repeat(60));

  // PRUEBA 3: Producto con cantidad negativa (debe fallar)

  console.log('Prueba 3: Validación - Producto con cantidad negativa (DEBE FALLAR)');
  
  const productoConCantidadNegativa: Producto = {
    id: 'PROD005',
    nombre: 'Producto',
    descripcion: 'Descripción',
    precio: 100,
    cantidad: -10,  // Cantidad negativa - INVÁLIDO
    categoría: 'Test',
    fechaCreación: new Date()
  };

  resultado = await modulo.guardarProducto(productoConCantidadNegativa);
  if (!resultado.éxito) {
    console.log(`Validación funcionó correctamente`);
    console.log(`Error: ${resultado.error?.mensaje}`);
    console.log(`Detalles: ${resultado.error?.detalles}`);
  } else {
    console.log('Error: Debería haber rechazado el producto');
  }
  console.log('-'.repeat(60));

  // PRUEBA 4: Producto sin categoría (debe fallar)

  console.log('Prueba 4: Validación - Producto sin categoría (DEBE FALLAR)');
  
  const productoSinCategoria: Producto = {
    id: 'PROD006',
    nombre: 'Producto',
    descripcion: 'Descripción',
    precio: 100,
    cantidad: 5,
    categoría: '',  // Categoría vacía - INVÁLIDO
    fechaCreación: new Date()
  };

  resultado = await modulo.guardarProducto(productoSinCategoria);
  if (!resultado.éxito) {
    console.log(`Validación funcionó correctamente`);
    console.log(`Error: ${resultado.error?.mensaje}`);
    console.log(`Detalles: ${resultado.error?.detalles}`);
  } else {
    console.log('Error: Debería haber rechazado el producto');
  }
  console.log('-'.repeat(60));

  // PRUEBA 5: Cliente con email inválido (debe fallar)

  console.log('Prueba 5: Validación - Cliente con email inválido (DEBE FALLAR)');
  
  const clienteConEmailInvalido: Cliente = {
    id: 'CLI002',
    nombre: 'María García',
    email: 'email-sin-arroba',  // Email inválido - INVÁLIDO
    teléfono: '123-456-7890',
    dirección: 'Calle Secundaria 456',
    fechaRegistro: new Date(),
    activo: true
  };

  resultado = await modulo.guardarCliente(clienteConEmailInvalido);
  if (!resultado.éxito) {
    console.log(`Validación funcionó correctamente`);
    console.log(`Error: ${resultado.error?.mensaje}`);
    console.log(`Detalles: ${resultado.error?.detalles}`);
  } else {
    console.log('Error: Debería haber rechazado el cliente');
  }
  console.log('-'.repeat(60));

  // PRUEBA 6: Cliente sin nombre (debe fallar)

  console.log('Prueba 6: Validación - Cliente sin nombre (DEBE FALLAR)');
  
  const clienteSinNombre: Cliente = {
    id: 'CLI003',
    nombre: '',  // Nombre vacío - INVÁLIDO
    email: 'correo@example.com',
    teléfono: '123-456-7890',
    dirección: 'Calle Terciaria 789',
    fechaRegistro: new Date(),
    activo: true
  };

  resultado = await modulo.guardarCliente(clienteSinNombre);
  if (!resultado.éxito) {
    console.log(`Validación funcionó correctamente`);
    console.log(`Error: ${resultado.error?.mensaje}`);
    console.log(`Detalles: ${resultado.error?.detalles}`);
  } else {
    console.log('Error: Debería haber rechazado el cliente');
  }
  console.log('-'.repeat(60));

  // PRUEBA 7: Cliente sin teléfono (debe fallar)

  console.log('Prueba 7: Validación - Cliente sin teléfono (DEBE FALLAR)');
  
  const clienteSinTelefono: Cliente = {
    id: 'CLI004',
    nombre: 'Carlos López',
    email: 'carlos@example.com',
    teléfono: '',  // Teléfono vacío - INVÁLIDO
    dirección: 'Calle Cuarta 1011',
    fechaRegistro: new Date(),
    activo: true
  };

  resultado = await modulo.guardarCliente(clienteSinTelefono);
  if (!resultado.éxito) {
    console.log(`Validación funcionó correctamente`);
    console.log(`Error: ${resultado.error?.mensaje}`);
    console.log(`Detalles: ${resultado.error?.detalles}`);
  } else {
    console.log('Error: Debería haber rechazado el cliente');
  }
  console.log('-'.repeat(60));

  // PRUEBA 8: Cliente sin dirección (debe fallar)

  console.log('Prueba 8: Validación - Cliente sin dirección (DEBE FALLAR)');
  
  const clienteSinDireccion: Cliente = {
    id: 'CLI005',
    nombre: 'Ana Martínez',
    email: 'ana@example.com',
    teléfono: '098-765-4321',
    dirección: '',  // Dirección vacía - INVÁLIDO
    fechaRegistro: new Date(),
    activo: true
  };

  resultado = await modulo.guardarCliente(clienteSinDireccion);
  if (!resultado.éxito) {
    console.log(`Validación funcionó correctamente`);
    console.log(`Error: ${resultado.error?.mensaje}`);
    console.log(`Detalles: ${resultado.error?.detalles}`);
  } else {
    console.log('Error: Debería haber rechazado el cliente');
  }
  console.log('-'.repeat(60));

  console.log('='.repeat(60));
  console.log('PRUEBAS DE VALIDACIÓN COMPLETADAS');
}

// Ejecutar las pruebas
ejecutarPruebasValidacion().catch(error => {
  console.error('Error crítico:', error);
  process.exit(1);  // Detener el programa si hay error fatal
});