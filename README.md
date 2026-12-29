
# Sistema de Control de Rescate y Adopción Animal

## 1. Descripción del proyecto

El Sistema de Control de Rescate y Adopción Animal es una aplicación web desarrollada para gestionar los casos de animales rescatados, facilitando el registro, seguimiento y actualización de su estado.

El sistema permite administrar la información de perros, gatos y animales silvestres, manteniendo organizados sus datos y el proceso de recuperación y adopción.

## 2. Objetivos

- Registrar animales rescatados.
- Consultar los casos registrados.
- Actualizar la información y el estado de los animales.
- Eliminar registros cuando sea necesario.
- Mantener la información almacenada en una base de datos MongoDB.

## 3. Tecnologías utilizadas

| Tecnología | Utilidad |
|---|---|
| HTML5 | Estructura de la interfaz |
| CSS3 | Diseño y estilos |
| JavaScript | Funcionalidad del sistema |
| Node.js | Entorno de ejecución del backend |
| Express.js | Desarrollo de la API REST |
| MongoDB Atlas | Base de datos documental |
| Mongoose | Conexión y gestión de datos |
| Postman | Pruebas de los endpoints |
| Git y GitHub | Control de versiones |

## 4. Estructura del proyecto

sistema-rescate-adopcion-animal/
│
├── assets/
├── index.html
├── reportar.html
├── rescates.html
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── historial-veterinario.md
├── registro-animales.md
├── solicitudes-adopcion.md
├── .gitignore
└── README.md

## 5. Requisitos previos

Para ejecutar el proyecto se necesita:

- Node.js instalado.
- npm instalado.
- Una cuenta de MongoDB Atlas.
- Git instalado.
- Postman para probar la API.

## 6. Instalación del proyecto

Clonar el repositorio:

```bash
git clone https://github.com/jcaicedo3339/sistema-rescate-adopcion-animal.git
```

Ingresar a la carpeta del backend:

```bash
cd sistema-rescate-adopcion-animal/backend
```

Instalar las dependencias:

```bash
npm install
```

## 7. Configuración de la base de datos

El proyecto utiliza MongoDB Atlas para almacenar la información de los animales rescatados.

Crear un archivo `.env` dentro de la carpeta `backend` con la siguiente configuración:

```env
MONGO_URI=mongodb+srv://USUARIO:CONTRASEÑA@TU-CLUSTER.mongodb.net/sistema_rescate?retryWrites=true&w=majority

PORT=3000
```

**Importante:** reemplazar los valores de ejemplo por las credenciales y dirección reales de MongoDB Atlas.

No compartir el archivo `.env` ni subirlo a GitHub.

## 8. Modelo de datos: Rescates

La colección `rescates` almacena la información de los animales registrados.

| Atributo | Descripción |
|---|---|
| id | Identificador único generado por MongoDB |
| titulo | Título del caso de rescate |
| descripcion | Descripción del incidente |
| categoria | Perro, Gato o Silvestre |
| urgencia | Alta, Media o Baja |
| estado | Situación actual del animal |

Los estados disponibles son:

- Rescatado.
- En Tratamiento.
- En Adopción.
- Adoptado.

## 9. Ejecución del servidor

Desde la carpeta `backend`, ejecutar:

```bash
npm run dev
```

El servidor se ejecutará localmente en:

```text
http://localhost:3000
```

La conexión con MongoDB Atlas debe realizarse correctamente antes de utilizar las operaciones de la API.

## 10. Endpoints de la API REST

La API permite realizar operaciones CRUD (Crear, Leer, Actualizar y Eliminar).

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /rescates | Consultar todos los rescates |
| GET | /rescates/:id | Consultar un rescate específico |
| POST | /rescates | Registrar un nuevo rescate |
| PUT | /rescates/:id | Actualizar un rescate |
| DELETE | /rescates/:id | Eliminar un rescate |

### Ejemplo de registro (POST)

```json
{
  "titulo": "Perro encontrado en la calle",
  "descripcion": "Animal encontrado y trasladado para recibir atención.",
  "categoria": "Perro",
  "urgencia": "Alta",
  "estado": "Rescatado"
}
```

## 11. Pruebas de funcionamiento

Para comprobar el funcionamiento de la API se utiliza Postman.

Se realizan las siguientes pruebas:

1. POST: registrar un nuevo animal rescatado.
2. GET: consultar todos los animales registrados.
3. GET por ID: buscar un caso específico.
4. PUT: actualizar los datos de un animal.
5. DELETE: eliminar un registro.

Las respuestas de los endpoints se presentan en formato JSON.

Las pruebas se realizan mediante solicitudes HTTP desde Postman.
## 12. Control de versiones

El proyecto utiliza Git y GitHub para administrar los cambios y el desarrollo del sistema.

La funcionalidad del backend se desarrolla en la rama:

```bash
feature/backend-api
```

Una vez finalizado y probado el desarrollo, se integra mediante una fusión con la rama:

```bash
develop
```