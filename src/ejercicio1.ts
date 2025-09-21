// Enum para los estados de un producto
enum EstadoProducto {
  Disponible,
  Agotado,
  Descontinuado
}


type IDProducto = string | number;

// Interfaz que define la estructura de un producto
interface Producto {
  id: IDProducto;
  nombre: string;
  precio: number;
  estado: EstadoProducto;
  descripcion?: string; // opcional
}

// Función para imprimir los detalles de un producto
const imprimirProducto = (producto: Producto): void => {
  console.log("---------- Producto ----------");
  console.log(`ID: ${producto.id}`);
  console.log(`Nombre: ${producto.nombre}`);
  console.log(`Precio: $${producto.precio}`);
  console.log(`Estado: ${EstadoProducto[producto.estado]}`);
  if (producto.descripcion) {
    console.log(`Descripción: ${producto.descripcion}`);
  }
  console.log("-------------------------------\n");
};

// Creamos algunos productos
const laptop: Producto = {
  id: 101,
  nombre: "Laptop Gamer",
  precio: 1500,
  estado: EstadoProducto.Disponible,
  descripcion: "Laptop potente para juegos y tareas pesadas"
};

const mouse: Producto = {
  id: "M202",
  nombre: "Mouse Inalámbrico",
  precio: 25,
  estado: EstadoProducto.Agotado
};

imprimirProducto(laptop);
imprimirProducto(mouse);
