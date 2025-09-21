// Interfaz Usuario con propiedad opcional email
interface Usuario {
  nombre: string;
  edad: number;
  email?: string; 
}

// Imprimir los datos de un usuario
const imprimirUsuario = (usuario: Usuario): void => {
  console.log("------ Usuario ------");
  console.log(`Nombre: ${usuario.nombre}`);
  console.log(`Edad: ${usuario.edad}`);
  if (usuario.email) {
    console.log(`Email: ${usuario.email}`);
  } else {
    console.log("Email: No proporcionado");
  }
  console.log("--------------------\n");
};

// Objetos que cumplen la interfaz Usuario
const juan: Usuario = {
  nombre: "Juan Pérez",
  edad: 30,
  email: "juan.perez@email.com" 
};

const ana: Usuario = {
  nombre: "Ana López",
  edad: 25

};


imprimirUsuario(juan);
imprimirUsuario(ana);
