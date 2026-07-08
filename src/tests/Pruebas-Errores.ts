import ModuloPersistencia from '../services/Persistencia';
import { promises as fs } from 'fs';
import * as path from 'path';

async function ejecutarPruebasErrores() {
  const directorioTest = './src/data-test';
  const modulo = new ModuloPersistencia(directorioTest);

  console.log('='.repeat(60));
  console.log('PRUEBAS DE MANEJO DE ERRORES');


  // PREPARACIÓN: Crear directorio de pruebas
  try {
    await fs.mkdir(directorioTest, { recursive: true });
  } catch (error) {
    console.log('Directorio de pruebas ya existe');
  }

  // PRUEBA 1: Leer cuando el archivo no existe
  console.log('Prueba 1: Leer archivo que NO EXISTE');
  console.log('Esperado: Error ARCHIVO_NO_EXISTE');
  
  const productosNoExisten = await modulo.leerProductos();
  
  if ('tipo' in productosNoExisten) {
    console.log(`Exito: Error capturado correctamente: ${productosNoExisten.tipo}`);
    console.log(`Mensaje: ${productosNoExisten.mensaje}`);
    console.log(`Detalles: ${productosNoExisten.detalles}`);
  } else {
    console.log('Error: Debería haber retornado un error');
  }
  console.log('-'.repeat(60));

  // PRUEBA 2: JSON corrupto
  console.log('Prueba 2: Leer archivo con JSON CORRUPTO');
  console.log('Esperado: Error JSON_INVALIDO');
  
  const rutaCorrupta = path.join(directorioTest, 'productos.json');
  await fs.writeFile(rutaCorrupta, '{esto no es json válido', 'utf-8');

  const productosCorruptos = await modulo.leerProductos();
  
  if ('tipo' in productosCorruptos) {
    console.log(`Exito: Error capturado correctamente: ${productosCorruptos.tipo}`);
    console.log(`Mensaje: ${productosCorruptos.mensaje}`);
    console.log(`Detalles: ${productosCorruptos.detalles}`);
  } else {
    console.log('Error: Debería haber retornado un error JSON_INVALIDO');
  }
  console.log('-'.repeat(60));

  // PRUEBA 3: Archivo vacío
  console.log('Prueba 3: Leer archivo VACIO');
  console.log('Esperado: Array vacío (sin error)');
  
  await fs.writeFile(rutaCorrupta, '', 'utf-8');

  const productosVacios = await modulo.leerProductos();
  
  if (!('tipo' in productosVacios) && productosVacios.length === 0) {
    console.log(`Exito: Retornó array vacío sin errores`);
  } else {
    console.log('Error: Debería retornar array vacío');
  }
  console.log('-'.repeat(60));

  // PRUEBA 4: JSON válido pero array vacío
  console.log('Prueba 4: Leer archivo con JSON válido pero ARRAY VACIO');
  console.log('Esperado: Array vacío (sin error)');
  
  await fs.writeFile(rutaCorrupta, '[]', 'utf-8');

  const productosJsonVacio = await modulo.leerProductos();
  
  if (!('tipo' in productosJsonVacio) && productosJsonVacio.length === 0) {
    console.log(`Exito: Retornó array vacío sin errores`);
  } else {
    console.log('Error: Debería retornar array vacío');
  }
  console.log('-'.repeat(60));

  // PRUEBA 5: Validación falla en guardar
  console.log('Prueba 5: Guardar con VALIDACION FALLIDA');
  console.log('Esperado: Error VALIDACION_FALLIDA');
  
  await fs.writeFile(rutaCorrupta, '[]', 'utf-8');

  const resultado = await modulo.guardarProducto({
    id: 'TEST',
    nombre: '',
    descripcion: 'Test',
    precio: 100,
    cantidad: 5,
    categoría: 'Test',
    fechaCreación: new Date()
  });

  if (!resultado.éxito && resultado.error?.tipo === 'VALIDACION_FALLIDA') {
    console.log(`Exito: Error capturado correctamente: ${resultado.error.tipo}`);
    console.log(`Mensaje: ${resultado.error.mensaje}`);
    console.log(`Detalles: ${resultado.error.detalles}`);
  } else {
    console.log('Error: Debería haber retornado VALIDACION_FALLIDA');
  }
  console.log('-'.repeat(60));

  // PRUEBA 6: Guardar exitosamente después de error
  console.log('Prueba 6: Recuperarse después de un error');
  console.log('Esperado: Guardar exitosamente');
  
  const productoValido = {
    id: 'TEST001',
    nombre: 'Producto de Prueba',
    descripcion: 'Test',
    precio: 50,
    cantidad: 3,
    categoría: 'Test',
    fechaCreación: new Date()
  };

  const resultadoGuardar = await modulo.guardarProducto(productoValido);
  
  if (resultadoGuardar.éxito) {
    console.log(`Exito: Producto guardado exitosamente después del error`);
    
    const productosLeidos = await modulo.leerProductos();
    if (!('tipo' in productosLeidos) && productosLeidos.length > 0) {
      console.log(`Exito: Archivo contiene ahora ${productosLeidos.length} producto(s)`);
    }
  } else {
    console.log(`Error: No se pudo guardar el producto`);
  }
  console.log('-'.repeat(60));

  // LIMPIEZA: Eliminar directorio de pruebas
  console.log('Prueba 7: LIMPIEZA - Eliminar archivos de prueba');
  
  try {
    await fs.rm(directorioTest, { recursive: true, force: true });
    console.log('Exito: Archivos de prueba eliminados correctamente');
  } catch (error) {
    console.log('Advertencia: No se pudieron eliminar todos los archivos de prueba');
  }
  console.log('-'.repeat(60));

  console.log('\n' + '='.repeat(60));
  console.log('PRUEBAS DE ERRORES COMPLETADAS');
}

ejecutarPruebasErrores().catch(error => {
  console.error('Error crítico:', error);
  process.exit(1);
});