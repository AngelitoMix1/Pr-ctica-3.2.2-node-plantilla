\# Plantilla Base - Proyecto Node.js



Esta es una estructura base para el desarrollo de APIs y aplicaciones backend escalables utilizando Node.js y Express.



\## Estructura de Carpetas (`/src`)



El código fuente está organizado en módulos para separar responsabilidades:



\* \*\*`/config`\*\*: Archivos de configuración general (conexiones a bases de datos, variables de entorno, etc.).

\* \*\*`/controllers`\*\*: Contiene la lógica principal que procesa las peticiones de los usuarios. Recibe la solicitud de las rutas y envía la respuesta.

\* \*\*`/middlewares`\*\*: Funciones intermedias que se ejecutan antes de llegar al controlador (ej. validación de tokens, autenticación, manejo de errores).

\* \*\*`/models`\*\*: Representación de los datos y esquemas de la base de datos (ej. modelos de Mongoose o Sequelize).

\* \*\*`/routes`\*\*: Definición de los endpoints (URLs) de la API y su vinculación con los controladores correspondientes.

\* \*\*`/services`\*\*: Lógica de negocio pesada o llamadas a APIs externas. Los controladores llaman a los servicios para mantener el código limpio.



\## Scripts de Desarrollo



\* `npm start`: Inicia la aplicación en modo producción usando el comando nativo de Node.

\* `npm run dev`: Inicia la aplicación en modo desarrollo utilizando `nodemon`, lo que permite reiniciar el servidor automáticamente al guardar cambios en el código.

