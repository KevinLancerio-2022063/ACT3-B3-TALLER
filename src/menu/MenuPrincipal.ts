import { promises as fs } from 'fs';
import { rl } from '../utils/readline';

export async function menuPruebas() {

  // Función para hacer preguntas
  const pregunta = (texto: string): Promise<string> => {
    return new Promise((resolve) => {
      rl.question(texto, (respuesta) => {
        resolve(respuesta);
      });
    });
  };

  let salir = false;

  while (!salir) {
  
    console.log('Selecciona que pruebas deseas ejecutar:');
    console.log('');
    console.log('1. Ejecutar PRUEBAS BASICAS');
    console.log('2. Ejecutar PRUEBAS DE VALIDACION');
    console.log('3. Ejecutar PRUEBAS DE ERRORES');
    console.log('4. Salir');
    console.log('');

    const opcion = await pregunta('Ingresa tu opcion (1-4): ');

    // Limpiar directorio data SOLO si vamos a ejecutar pruebas
    if (opcion !== '0') {
      try {
        await fs.rm('./src/data', { recursive: true, force: true });
        await fs.rm('./src/data-test', { recursive: true, force: true });
        // Crear directorio data vacio para las pruebas
        await fs.mkdir('./src/data', { recursive: true });
        console.log('\nDirectorios preparados\n');
      } catch (error) {
        console.log('Error preparando directorios:', error);
      }
    }

    try {
      switch (opcion) {
        case '1':
          // Opcion 1: Pruebas Basicas
          console.log('EJECUTANDO: PRUEBAS BASICAS');
          await import(`../tests/pruebas-basicas?t=${Date.now()}`);
          console.log('');
          break;

        case '2':
          // Opcion 2: Pruebas de Validacion
          console.log('EJECUTANDO: PRUEBAS DE VALIDACION');
          await import(`../tests/pruebas-validacion?t=${Date.now()}`);
          console.log('');
          break;

        case '3':
          // Opcion 3: Pruebas de Errores
          console.log('EJECUTANDO: PRUEBAS DE ERRORES');
          await import(`../tests/pruebas-errores?t=${Date.now()}`);
          console.log('');
          break;

        case '4':
          // Opcion 4: Salir
          console.log('Gracias por usar el modulo de persistencia. Hasta luego!');
          salir = true;
          break;

        default:
          // Opcion invalida
          console.log('Opcion no valida. Por favor ingresa un numero entre 0 y 4');
          break;
      }

      // Si no es salir, esperar a que el usuario presione Enter para continuar
      if (opcion !== '4' && opcion >= '1' && opcion <= '4') {
        await pregunta('Presiona Enter para regresar al menu principal...');
      }

    } catch (error) {
      console.error('Error al ejecutar las pruebas:', error);
      await pregunta('Presiona Enter para regresar al menu principal...');
    }
  }

  // Cerrar la interfaz de readline
  rl.close();
}

export default menuPruebas;