// Enum con todos los días de la semana
enum DiaSemana {
  Lunes,
  Martes,
  Miercoles,
  Jueves,
  Viernes,
  Sabado,
  Domingo
}

// Función que recibe un día y devuelve true si es fin de semana usando switch
const esFinDeSemana = (dia: DiaSemana): boolean => {
  switch (dia) {
    case DiaSemana.Sabado:
    case DiaSemana.Domingo:
      return true;
    default:
      return false;
  }
};


const hoy = DiaSemana.Viernes;
const mañana = DiaSemana.Sabado;

console.log(`¿Es viernes fin de semana? ${esFinDeSemana(hoy)}`);   
console.log(`¿Es sábado fin de semana? ${esFinDeSemana(mañana)}`); 
console.log(`Domingo: ${esFinDeSemana(DiaSemana.Domingo)}`);      
console.log(`Miércoles: ${esFinDeSemana(DiaSemana.Miercoles)}`);  
