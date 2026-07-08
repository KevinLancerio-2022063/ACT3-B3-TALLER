// Importar lo que necesitamos para las pruebas
import ModuloPersistencia from '../services/Persistencia';
import { Producto, Cliente } from '../models/index';

// FUNCIÓN PRINCIPAL: Ejecuta todas las pruebas
async function ejecutarPruebasBasicas() {
  // Crear una instancia del módulo de persistencia
  const modulo = new ModuloPersistencia('./src/data');

  console.log('PRUEBAS BÁSICAS - GUARDAR Y LEER');

  // PRUEBA 1: Guardar un producto válido

  console.log('Prueba 1: Guardar producto válido');
  
  const producto1: Producto = {
    id: 'PROD001',
    nombre: 'Laptop HP',
    descripcion: 'Laptop de 15.6 pulgadas con procesador i7',
    precio: 899.99,
    cantidad: 10,
    categoría: 'Electrónica',
    fechaCreación: new Date()
  };

  let resultado = await modulo.guardarProducto(producto1);
  if (resultado.éxito) {
    console.log('Producto guardado correctamente');
  } else {
    console.log(`Error: ${resultado.error?.mensaje}`);
  }
  console.log('-'.repeat(60));

  // PRUEBA 2: Guardar otro producto

  console.log('Prueba 2: Guardar segundo producto');
  
  const producto2: Producto = {
    id: 'PROD002',
    nombre: 'Monitor Dell',
    descripcion: 'Monitor 24 pulgadas Full HD',
    precio: 299.99,
    cantidad: 5,
    categoría: 'Periféricos',
    fechaCreación: new Date()
  };

  resultado = await modulo.guardarProducto(producto2);
  if (resultado.éxito) {
    console.log('Segundo producto guardado correctamente');
  } else {
    console.log(`Error: ${resultado.error?.mensaje}`);
  }
    console.log('-'.repeat(60));

  // PRUEBA 3: Leer todos los productos

  console.log('Prueba 3: Leer todos los productos');
  
  const productosLeídos = await modulo.leerProductos();
  
  // Verificar si la lectura retornó un error o un array
  if ('tipo' in productosLeídos) {
    console.log(`Error: ${productosLeídos.mensaje}`);
  } else {
    console.log(`Se leyeron ${productosLeídos.length} producto(s):`);
    // Mostrar cada producto
    productosLeídos.forEach(p => {
      console.log(`  - ${p.nombre} ($${p.precio}) - Cantidad: ${p.cantidad}`);
    });
  }
    console.log('-'.repeat(60));

  // PRUEBA 4: Guardar un cliente

  console.log('Prueba 4: Guardar cliente válido');
  
  const cliente1: Cliente = {
    id: 'CLI001',
    nombre: 'Juan Pérez',
    email: 'juan@example.com',
    teléfono: '123-456-7890',
    dirección: 'Calle Principal 123, Apartamento 4B',
    fechaRegistro: new Date(),
    activo: true
  };

  resultado = await modulo.guardarCliente(cliente1);
  if (resultado.éxito) {
    console.log('Cliente guardado correctamente');
  } else {
    console.log(`Error: ${resultado.error?.mensaje}`);
  }
  console.log('-'.repeat(60));

  // PRUEBA 5: Leer todos los clientes

  console.log('Prueba 5: Leer todos los clientes');
  
  const clientesLeídos = await modulo.leerClientes();
  
  // Verificar si la lectura retornó un error o un array
  if ('tipo' in clientesLeídos) {
    console.log(`Error: ${clientesLeídos.mensaje}`);
  } else {
    console.log(`Se leyeron ${clientesLeídos.length} cliente(s):`);
    // Mostrar cada cliente
    clientesLeídos.forEach(c => {
      console.log(`  - ${c.nombre} (${c.email}) - Activo: ${c.activo}`);
    });
  }
  console.log('-'.repeat(60));

  // PRUEBA 6: Buscar producto por ID
console.log('Prueba 6: Buscar producto por ID');

const productoBuscado = await modulo.obtenerProductoPorId('PROD001');

// Verificar el resultado - FORMA CORRECTA
if (productoBuscado === null) {
  console.log('Error: Producto no encontrado');
} else if ('tipo' in productoBuscado) {
  // Si tiene propiedad 'tipo', es un ErrorManejo
  console.log(`Error: ${productoBuscado.mensaje}`);
} else {
  // Si no, es un Producto válido
  console.log(`Exito: Producto encontrado: ${productoBuscado.nombre}`);
}

console.log('-'.repeat(60));

// PRUEBA 7: Buscar cliente por ID
console.log('Prueba 7: Buscar cliente por ID');

const clienteBuscado = await modulo.obtenerClientePorId('CLI001');

// Verificar el resultado - FORMA CORRECTA
if (clienteBuscado === null) {
  console.log('Error: Cliente no encontrado');
} else if ('tipo' in clienteBuscado) {
  // Si tiene propiedad 'tipo', es un ErrorManejo
  console.log(`Error: ${clienteBuscado.mensaje}`);
} else {
  // Si no, es un Cliente válido
  console.log(`Exito: Cliente encontrado: ${clienteBuscado.nombre}`);
}

console.log('-'.repeat(60));

  // PRUEBA 8: Actualizar un producto (guardar con ID existente)

  console.log('Prueba 8: Actualizar producto existente');
  
  const productoActualizado: Producto = {
    id: 'PROD001',  // Mismo ID
    nombre: 'Laptop HP (Actualizada)',  // Nombre diferente
    descripcion: 'Laptop de 15.6 pulgadas mejorada',
    precio: 950.00,  // Precio diferente
    cantidad: 8,     // Cantidad diferente
    categoría: 'Electrónica',
    fechaCreación: new Date()
  };

  resultado = await modulo.guardarProducto(productoActualizado);
  if (resultado.éxito) {
    console.log('Producto actualizado correctamente');
    // Verificar que se actualizó
    const productoVerify = await modulo.obtenerProductoPorId('PROD001');
    if (productoVerify && !('tipo' in productoVerify)) {
      console.log(`Nuevo precio: $${productoVerify.precio}`);
      console.log(`Nuevo nombre: ${productoVerify.nombre}`);
    }
  } else {
    console.log(`Error: ${resultado.error?.mensaje}`);
  }
  console.log('-'.repeat(60));

  console.log('='.repeat(60));
  console.log('PRUEBAS BÁSICAS COMPLETADAS');
}


// Ejecutar las pruebas
ejecutarPruebasBasicas().catch(error => {
  console.error('Error crítico:', error);
  process.exit(1);  // Detener el programa si hay error fatal
});