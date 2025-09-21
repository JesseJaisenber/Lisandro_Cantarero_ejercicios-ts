
// Devuelve un array con el nombre repetido
const repetirNombre = (nombre: string, veces: number): string[] => {
  const resultado: string[] = [];
  for (let i = 0; i < veces; i++) {
    resultado.push(nombre);
  }
  return resultado;
};


const nombresRepetidos1 = repetirNombre("Juan", 3);
const nombresRepetidos2 = repetirNombre("Ana", 5);  

// Mostrar resultados
console.log(nombresRepetidos1); 
console.log(nombresRepetidos2);
