# Backend - Proyecto Real (NestJS)

Backend profesional construido con NestJS, TypeORM y PostgreSQL/MySQL.

## 🚀 Características

- ✅ Arquitectura modular con NestJS
- ✅ Base de datos con TypeORM (PostgreSQL/MySQL)
- ✅ CORS habilitado para frontend en puerto 5173
- ✅ Validación global con class-validator
- ✅ Módulo Counter con operaciones CRUD
- ✅ Configuración con variables de entorno
- ✅ ESLint y Prettier configurados

## 📋 Requisitos

- Node.js >= 18
- npm o yarn
- PostgreSQL o MySQL

## 🔧 Instalación

1. **Clonar el repositorio**
```bash
git clone <tu-repositorio>
cd backend-react-proyecto-real
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales de base de datos:
```
DB_TYPE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=tu_contraseña
DB_DATABASE=proyecto_real
DB_SYNCHRONIZE=true
```

4. **Crear la base de datos** (si es necesario)
```sql
CREATE DATABASE proyecto_real;
```

## 🏃 Ejecutar el proyecto

### Desarrollo
```bash
npm run start:dev
```

El servidor se ejecutará en `http://localhost:3000`

### Producción
```bash
npm run build
npm run start:prod
```

## 📚 API Endpoints

### Counter Module

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/counter` | Obtiene el valor actual del contador |
| POST | `/counter/update` | Actualiza el valor del contador |
| POST | `/counter/increment` | Incrementa el contador en 1 |
| POST | `/counter/reset` | Reinicia el contador a 0 |

### Ejemplo de uso

**Obtener contador:**
```bash
curl http://localhost:3000/counter
```

**Actualizar contador:**
```bash
curl -X POST http://localhost:3000/counter/update \
  -H "Content-Type: application/json" \
  -d '{"count": 42}'
```

**Incrementar contador:**
```bash
curl -X POST http://localhost:3000/counter/increment
```

**Resetear contador:**
```bash
curl -X POST http://localhost:3000/counter/reset
```

## 📁 Estructura del proyecto

```
src/
├── counter/
│   ├── dto/
│   │   └── update-counter.dto.ts
│   ├── counter.controller.ts
│   ├── counter.entity.ts
│   ├── counter.service.ts
│   └── counter.module.ts
├── common/
├── app.module.ts
└── main.ts
```

## 🔐 CORS

El proyecto tiene CORS habilitado para:
- `http://localhost:5173` (Frontend React/Vite)
- `http://127.0.0.1:5173`
- `http://localhost:3000`

Para agregar más orígenes, edita `src/main.ts` en la configuración de `enableCors()`.

## 🛠️ Scripts disponibles

- `npm run build` - Compilar el proyecto
- `npm run start` - Ejecutar el proyecto compilado
- `npm run start:dev` - Ejecutar en modo desarrollo con hot-reload
- `npm run start:debug` - Ejecutar con debugger habilitado
- `npm run lint` - Ejecutar ESLint y arreglar errores
- `npm run format` - Formatear código con Prettier
- `npm test` - Ejecutar tests
- `npm run test:cov` - Ejecutar tests con cobertura

## 📦 Dependencias principales

- **@nestjs/core** - Framework NestJS
- **@nestjs/typeorm** - Integración TypeORM
- **typeorm** - ORM para Node.js
- **class-validator** - Validación de DTOs
- **pg** - Driver PostgreSQL
- **mysql2** - Driver MySQL

## 🐛 Troubleshooting

### Error de conexión a base de datos
Verifica que:
- Las credenciales en `.env` son correctas
- El servidor de base de datos está corriendo
- El puerto es el correcto

### Error de CORS
Asegúrate de que el origen de tu frontend está en la lista de `enableCors()` en `src/main.ts`

## 📝 Notas

- La sincronización automática (`DB_SYNCHRONIZE=true`) crea las tablas automáticamente. En producción, usa migraciones.
- Los DTOs usan `class-validator` para validación automática
- El ValidationPipe global valida y transforma los datos automáticamente

## 📄 Licencia

UNLICENSED
