# 🚀 NestJS Backend - Guía de Inicio Rápido

## 📋 ¿Qué se ha creado?

Se ha generado un proyecto NestJS profesional con estructura lista para producción que incluye:

### ✅ Componentes Principales

1. **Módulo Counter** - Gestiona un contador persistente en la base de datos
   - Controlador con 4 endpoints REST
   - Servicio con lógica de negocio
   - Entidad TypeORM con campos `id` y `count`
   - DTO de validación con class-validator

2. **AppModule** - Configuración centralizada
   - ConfigModule para variables de entorno
   - TypeOrmModule con soporte PostgreSQL/MySQL
   - Sincronización automática de esquema

3. **main.ts** - Punto de entrada
   - CORS habilitado para puerto 5173 (frontend React/Vite)
   - Validación global con ValidationPipe
   - Listeners informativos en consola

---

## 🔧 Configuración Inicial

### 1. Base de Datos

**Para PostgreSQL:**
```sql
CREATE DATABASE proyecto_real;
```

**Para MySQL:**
```sql
CREATE DATABASE proyecto_real;
```

### 2. Variables de Entorno

El archivo `.env` ya está configurado. Si necesitas cambiar la base de datos:

```env
# PostgreSQL
DB_TYPE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=tu_contraseña
DB_DATABASE=proyecto_real

# O MySQL
DB_TYPE=mysql
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=tu_contraseña
DB_DATABASE=proyecto_real
```

---

## 🏃 Ejecutar el Servidor

### Modo Desarrollo (con hot-reload)
```bash
npm run start:dev
```

### Modo Producción
```bash
npm run build
npm run start:prod
```

### Modo Debug
```bash
npm run start:debug
```

El servidor estará disponible en: **http://localhost:3000**

---

## 📡 Endpoints disponibles

### GET /counter
Obtiene el valor actual del contador

**Respuesta:**
```json
{
  "id": "uuid-aquí",
  "count": 0
}
```

### POST /counter/update
Actualiza el contador con un nuevo valor

**Request Body:**
```json
{
  "count": 42
}
```

**Respuesta:**
```json
{
  "id": "uuid-aquí",
  "count": 42
}
```

### POST /counter/increment
Incrementa el contador en 1

**Respuesta:**
```json
{
  "id": "uuid-aquí",
  "count": 1
}
```

### POST /counter/reset
Reinicia el contador a 0

**Respuesta:**
```json
{
  "id": "uuid-aquí",
  "count": 0
}
```

---

## 🔌 Conectar desde Frontend (React en puerto 5173)

**Ejemplo con fetch:**
```javascript
// Obtener contador
const response = await fetch('http://localhost:3000/counter');
const data = await response.json();

// Actualizar contador
const updateResponse = await fetch('http://localhost:3000/counter/update', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ count: 42 })
});
```

**Ejemplo con axios:**
```javascript
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:3000'
});

// Obtener contador
const counter = await API.get('/counter');

// Actualizar contador
const updated = await API.post('/counter/update', { count: 42 });
```

---

## 📁 Estructura del Proyecto

```
src/
├── counter/                    # Módulo de contador
│   ├── dto/
│   │   └── update-counter.dto.ts    # Validación de datos
│   ├── counter.controller.ts   # Endpoints REST
│   ├── counter.entity.ts       # Tabla en base de datos
│   ├── counter.service.ts      # Lógica de negocio
│   └── counter.module.ts       # Configuración del módulo
├── common/                     # Código compartido (futuro)
├── app.module.ts               # Módulo raíz
└── main.ts                     # Punto de entrada
```

---

## 🛠️ Scripts Disponibles

```bash
npm run build          # Compilar proyecto
npm run start          # Ejecutar versión compilada
npm run start:dev      # Ejecutar con hot-reload
npm run start:debug    # Ejecutar con debugger
npm run lint           # Verificar código y corregir
npm run format         # Formatear código
npm run test           # Ejecutar tests
npm run test:cov       # Tests con cobertura
```

---

## 🔐 CORS Configurado

El proyecto tiene CORS habilitado para:
- ✅ `http://localhost:5173`
- ✅ `http://127.0.0.1:5173`
- ✅ `http://localhost:3000`

Para agregar más orígenes, edita [src/main.ts](src/main.ts#L8-L14):

```typescript
app.enableCors({
  origin: [
    'http://localhost:5173',
    'http://tu-dominio.com'  // Agregar aquí
  ],
  credentials: true,
});
```

---

## 📦 Dependencias Principales

| Paquete | Versión | Propósito |
|---------|---------|-----------|
| @nestjs/core | ^9.4.3 | Framework NestJS |
| @nestjs/typeorm | ^9.0.1 | ORM integrado |
| typeorm | ^0.3.17 | ORM para bases de datos |
| pg | ^8.11.3 | Driver PostgreSQL |
| mysql2 | ^3.6.5 | Driver MySQL |
| class-validator | ^0.14.0 | Validación de DTOs |
| class-transformer | ^0.5.1 | Transformación de datos |

---

## 🐛 Solución de Problemas

### Error: "Cannot connect to database"
- Verifica que el servicio de base de datos está corriendo
- Comprueba credenciales en `.env`
- Verifica el puerto (5432 PostgreSQL, 3306 MySQL)

### Error: CORS blocked
- Asegúrate de que tu frontend está en puerto 5173
- Verifica que el origen está en la lista de `enableCors()`

### Error: "Cannot find entity"
- TypeORM no sincronizó automáticamente
- Establece `DB_SYNCHRONIZE=true` en `.env`
- Reinicia el servidor

### Error: Validación fallida
- Comprueba que el JSON enviado coincide con UpdateCounterDto
- El campo `count` debe ser un número entero

---

## 🚀 Próximos Pasos

1. **Agregar autenticación** - JWT o sesiones
2. **Crear más módulos** - Usuarios, productos, etc.
3. **Configurar migraciones** - Para cambios en schema en producción
4. **Tests unitarios** - Cobertura de servicios
5. **Documentación Swagger** - API docs automática
6. **Logging y monitoreo** - Winston o similar

---

## 📚 Recursos Útiles

- [NestJS Documentation](https://docs.nestjs.com)
- [TypeORM Documentation](https://typeorm.io)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [MySQL Docs](https://dev.mysql.com/doc/)

---

## ✨ Notas Importantes

- ✅ El proyecto está compilado y listo para ejecutar
- ✅ Las variables de entorno están configuradas
- ✅ CORS está habilitado para desarrollo local
- ✅ La base de datos se sincroniza automáticamente
- ✅ Todo el código está validado y typed con TypeScript

---

**¡Tu backend profesional está listo para usar! 🎉**
