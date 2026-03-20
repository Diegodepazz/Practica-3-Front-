# FRONT | PRÁCTICA 3 | DIEGO DE PAZ GONZÁLEZ

- En esta práctica he desarrollado una aplicación utilizando Next.js que consume la API pública de DummyJSON para simular un catálogo de productos.
- La aplicación muestra un listado de productos y permite navegar a una página de detalle de cada uno mediante rutas dinámicas.
- En la página principal se muestran los productos indicando:

1. Imagen del producto
2. Nombre
3. Categoría
4. Precio

Además, incluye un buscador que permite filtrar los productos por nombre en tiempo real y navegar a la página de detalle de cada producto.
En la página de detalle de cada producto se muestran datos más específicos como:

1. Nombre del producto
2. Descripción
3. Categoría
4. Marca
5. Precio
6. Valoración
7. Stock disponible
8. Peso y dimensiones
9. Galería de imágenes

- También incluye un botón para volver a la página principal.

- Además, la aplicación utiliza componentes reutilizables, componentes contenedor con children, y gestión de estado en el componente padre, siguiendo la arquitectura indicada en la práctica.

# INSTALACIÓN Y EJECUCIÓN

- Comando para instalar las dependencias necesarias: 
        npm install

- Comando para arrancar el proyecto: 
        npm run dev

- Una vez ejecutado el proyecto se abre 
        http://localhost:3000


# CÓMO SE HA REALIZADO EL PROYECTO:

- El proyecto se ha creado utilizando Next.js, lo que permite trabajar con rutas automáticas basadas en carpetas y facilita la creación de páginas dinámicas.

- La aplicación funciona de la siguiente manera:

1. Al cargar la página principal se realiza una petición a la API de DummyJSON para obtener el listado de productos.

2. Los productos se muestran en forma de tarjetas, donde aparece la imagen, el nombre, la categoría y el precio.

3. Se incluye un buscador que permite filtrar los productos por nombre en tiempo real sin necesidad de recargar la página.

4. Cuando el usuario pulsa sobre un producto, se navega a una ruta dinámica donde se muestran más detalles del producto seleccionado.

5. En la página de detalle se realiza otra petición a la API para obtener la información completa del producto, incluyendo descripción, marca, valoración, stock, dimensiones e imágenes.

- Para la organización del código se ha utilizado la estructura de carpetas típica de Next.js:

1. app/ → contiene las páginas principales de la aplicación.

2. app/product/[id]/ → ruta dinámica para mostrar los detalles de cada producto.

3. components/ → contiene los componentes reutilizables como tarjetas, contenedores y buscador.

4. lib/api/ → contiene las funciones encargadas de hacer las peticiones a la API.

5. types/ → contiene las interfaces de TypeScript para definir la estructura de los productos.

6. globals.css → contiene los estilos generales de la aplicación.


# PROBLEMAS ENCONTRADOS Y SOLUCIONES

- Uno de los principales problemas fue trabajar con la estructura de datos de la API de DummyJSON, ya que algunos campos como las dimensiones, la marca o el peso no aparecen en todos los productos.

- La solución fue comprobar si los valores existían antes de mostrarlos en pantalla, utilizando condiciones para evitar errores cuando algún campo no estaba definido.

- Otro problema fue la navegación entre páginas, ya que era necesario utilizar correctamente el sistema de rutas dinámicas de Next.js para poder acceder a la página de detalle de cada producto mediante su id.

- También fue necesario gestionar correctamente el estado del buscador, ya que el filtrado debía hacerse en el componente padre y pasar la información al componente hijo utilizando props (state lifting).

- Otro aspecto que dio problemas fue la organización del proyecto, ya que había que separar correctamente los componentes, la lógica de la API y los tipos de datos para que el código fuera más claro y reutilizable.

- Finalmente, también fue necesario controlar la carga de datos desde la API para evitar que la página apareciera vacía mientras se obtenía la información.

# CONCLUSIÓN FINAL:

- Con esta práctica he aprendido a trabajar con Next.js y su sistema de rutas, incluyendo rutas normales y rutas dinámicas.

- También me ha servido para entender mejor cómo consumir una API externa y mostrar la información en diferentes páginas de la aplicación.

- Además, he practicado la creación de componentes reutilizables, el uso de componentes contenedor con children, y la gestión del estado en el componente principal.

- He aprendido a organizar mejor un proyecto separando los componentes, la lógica de la API, los tipos y las páginas.

- En general, esta práctica me ha ayudado a entender mejor el funcionamiento de Next.js y cómo estructurar aplicaciones web modernas de forma ordenada y reutilizable.