# Adoption API - Programación Backend III

API RESTful para la gestión de adopciones de mascotas, construida con Node.js, Express y documentada con Swagger/OpenAPI.

## Estructura del Proyecto

```
Programacion_backend_III/
├── src/
│   ├── app.js                          # Configuración de Express + inyección de dependencias
│   ├── server.js                        # Entry point - levanta el servidor
│   ├── routes/
│   │   └── adoption.router.js          # Router CRUD de adoptions con anotaciones Swagger
│   ├── controllers/
│   │   └── adoption.controller.js       # Lógica de negocio de cada endpoint
│   └── persistence/
│       └── memory.repository.js         # Repositorio en memoria (patrón Repository)
├── tests/
│   └── functional/
│       └── adoption.test.js             # 27 tests funcionales con Jest + Supertest
├── Dockerfile                           # Imagen Docker optimizada
├── .dockerignore
├── .gitignore
├── jest.config.js
├── package.json
└── README.md
```

## Endpoints

| Método  | Ruta                   | Descripción                 |
|---------|------------------------|-----------------------------|
| GET     | /api/adoptions         | Listar todas las adopciones |
| GET     | /api/adoptions/:id     | Obtener adopción por ID     |
| POST    | /api/adoptions         | Crear nueva adopción        |
| PUT     | /api/adoptions/:id     | Actualizar adopción         |
| DELETE  | /api/adoptions/:id     | Eliminar adopción           |

### Modelo Adoption

| Campo     | Tipo   | Requerido | Descripción                       |
|-----------|--------|-----------|-----------------------------------|
| petName   | string | Sí        | Nombre de la mascota              |
| ownerName | string | Sí        | Nombre del dueño                  |
| date      | string | No        | Fecha de adopción (ISO 8601)      |
| status    | string | No        | pending, completed, cancelled     |

## Instalación y Ejecución Local

```bash
# Instalar dependencias
npm install

# Ejecutar el servidor
npm start

# Ejecutar los tests
npm test
```

El servidor se levanta en `http://localhost:3000`.

La documentación Swagger está disponible en `http://localhost:3000/api/docs`.

## Tests Funcionales

El proyecto cuenta con **27 tests funcionales** que cubren los siguientes escenarios:

- **POST /api/adoptions** (12 tests): Creación exitosa, datos faltantes/inválidos (petName, ownerName, date, status), valores por defecto
- **GET /api/adoptions** (2 tests): Lista vacía, lista con datos
- **GET /api/adoptions/:id** (2 tests): Obtención exitosa, ID inexistente (404)
- **PUT /api/adoptions/:id** (7 tests): Actualización exitosa, actualización parcial, ID inexistente, datos inválidos
- **DELETE /api/adoptions/:id** (3 tests): Eliminación exitosa, ID inexistente, verificación post-eliminación
- **Flujo de integración** (1 test): Ciclo completo CRUD

```bash
npm test
```

Resultado: `Tests: 27 passed, 27 total`

## Docker

### Construir la imagen localmente

```bash
docker build -t adoption-api:latest .
```

### Ejecutar el contenedor

```bash
docker run -p 3000:3000 adoption-api:latest
```

## Docker Hub

La imagen está disponible públicamente en Docker Hub:

**URL:** https://hub.docker.com/r/fabriciocaselli/adoption-api

### Descargar y ejecutar desde Docker Hub

```bash
# Descargar la imagen pública
docker pull fabriciocaselli/adoption-api:latest

# Ejecutar el contenedor
docker run -p 3000:3000 fabriciocaselli/adoption-api:latest
```

Una vez ejecutado, la API estará disponible en `http://localhost:3000` y la documentación Swagger en `http://localhost:3000/api/docs`.

## Tecnologías Utilizadas

- **Node.js 18** (Alpine en Docker)
- **Express** - Framework web
- **Jest + Supertest** - Testing funcional
- **Swagger / OpenAPI** - Documentación interactiva
- **Docker** - Contenerización
