# 🧪 Guía de Testing - API Counter

## 1️⃣ Prerequisitos

- ✅ Proyecto compilado (`npm run build`)
- ✅ Base de datos corriendo (PostgreSQL o MySQL)
- ✅ Servidor en desarrollo (`npm run start:dev`)

El servidor estará disponible en: **http://localhost:3000**

---

## 2️⃣ Testing con PowerShell (Windows)

### A. Obtener Contador
```powershell
$response = Invoke-WebRequest -Uri "http://localhost:3000/counter" -Method Get
$response.Content | ConvertFrom-Json | Format-Table
```

**Respuesta esperada:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "count": 0
}
```

---

### B. Actualizar Contador a 42
```powershell
$body = @{
    count = 42
} | ConvertTo-Json

$response = Invoke-WebRequest -Uri "http://localhost:3000/counter/update" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body

$response.Content | ConvertFrom-Json | Format-Table
```

**Respuesta esperada:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "count": 42
}
```

---

### C. Incrementar Contador
```powershell
$response = Invoke-WebRequest -Uri "http://localhost:3000/counter/increment" `
  -Method Post `
  -ContentType "application/json"

$response.Content | ConvertFrom-Json | Format-Table
```

**Respuesta esperada:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "count": 43
}
```

---

### D. Resetear Contador
```powershell
$response = Invoke-WebRequest -Uri "http://localhost:3000/counter/reset" `
  -Method Post `
  -ContentType "application/json"

$response.Content | ConvertFrom-Json | Format-Table
```

**Respuesta esperada:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "count": 0
}
```

---

## 3️⃣ Testing con cURL (Command Line)

### A. GET /counter
```bash
curl -X GET http://localhost:3000/counter
```

### B. POST /counter/update
```bash
curl -X POST http://localhost:3000/counter/update \
  -H "Content-Type: application/json" \
  -d '{"count": 100}'
```

### C. POST /counter/increment
```bash
curl -X POST http://localhost:3000/counter/increment \
  -H "Content-Type: application/json"
```

### D. POST /counter/reset
```bash
curl -X POST http://localhost:3000/counter/reset \
  -H "Content-Type: application/json"
```

---

## 4️⃣ Testing con Postman

### Crear Collection
1. Abre Postman
2. Crea nueva Collection: "Counter API"

### Request 1: GET Counter
```
Method: GET
URL: http://localhost:3000/counter
Headers: (ninguno necesario)
Body: (ninguno)
```

### Request 2: POST Update
```
Method: POST
URL: http://localhost:3000/counter/update
Headers: 
  - Content-Type: application/json
Body (raw JSON):
{
  "count": 99
}
```

### Request 3: POST Increment
```
Method: POST
URL: http://localhost:3000/counter/increment
Headers:
  - Content-Type: application/json
Body: (ninguno)
```

### Request 4: POST Reset
```
Method: POST
URL: http://localhost:3000/counter/reset
Headers:
  - Content-Type: application/json
Body: (ninguno)
```

---

## 5️⃣ Testing con JavaScript/Fetch

```javascript
// Base URL
const API = 'http://localhost:3000';

// 1. GET Counter
async function getCounter() {
  const res = await fetch(`${API}/counter`);
  const data = await res.json();
  console.log('Counter:', data);
  return data;
}

// 2. Update Counter
async function updateCounter(newCount) {
  const res = await fetch(`${API}/counter/update`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ count: newCount })
  });
  const data = await res.json();
  console.log('Updated:', data);
  return data;
}

// 3. Increment
async function increment() {
  const res = await fetch(`${API}/counter/increment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  });
  const data = await res.json();
  console.log('Incremented:', data);
  return data;
}

// 4. Reset
async function reset() {
  const res = await fetch(`${API}/counter/reset`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  });
  const data = await res.json();
  console.log('Reset:', data);
  return data;
}

// Ejecutar tests
(async () => {
  await getCounter();        // Obtiene actual
  await updateCounter(50);   // Actualiza a 50
  await increment();         // Suma 1 (51)
  await increment();         // Suma 1 (52)
  await getCounter();        // Verifica
  await reset();             // Reinicia
  await getCounter();        // Verifica
})();
```

---

## 6️⃣ Testing con React/Vite

```typescript
// src/services/api.ts
const API_URL = 'http://localhost:3000';

export async function getCounter() {
  const response = await fetch(`${API_URL}/counter`);
  return response.json();
}

export async function updateCounter(count: number) {
  const response = await fetch(`${API_URL}/counter/update`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ count })
  });
  return response.json();
}

export async function increment() {
  const response = await fetch(`${API_URL}/counter/increment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  });
  return response.json();
}

export async function reset() {
  const response = await fetch(`${API_URL}/counter/reset`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  });
  return response.json();
}

// src/components/Counter.tsx
import { useState, useEffect } from 'react';
import * as api from '../services/api';

export function Counter() {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCounter();
  }, []);

  async function loadCounter() {
    setLoading(true);
    const data = await api.getCounter();
    setCount(data.count);
    setLoading(false);
  }

  async function handleIncrement() {
    setLoading(true);
    const data = await api.increment();
    setCount(data.count);
    setLoading(false);
  }

  async function handleReset() {
    setLoading(true);
    const data = await api.reset();
    setCount(data.count);
    setLoading(false);
  }

  return (
    <div>
      <h1>Counter: {loading ? 'Loading...' : count}</h1>
      <button onClick={handleIncrement} disabled={loading}>
        Increment
      </button>
      <button onClick={handleReset} disabled={loading}>
        Reset
      </button>
    </div>
  );
}
```

---

## 7️⃣ Testing Automatizado - Script Testing

### archivo: `test-api.ps1`
```powershell
# Testing Script para Counter API
$API = "http://localhost:3000"
$TESTS_PASSED = 0
$TESTS_FAILED = 0

function Test-Endpoint {
    param(
        [string]$Name,
        [string]$Method,
        [string]$Endpoint,
        [string]$Body,
        [string]$ExpectedStatus = "200"
    )
    
    try {
        $params = @{
            Uri = "$API$Endpoint"
            Method = $Method
            ContentType = "application/json"
        }
        
        if ($Body) {
            $params.Body = $Body
        }
        
        $response = Invoke-WebRequest @params
        
        if ($response.StatusCode -eq [int]$ExpectedStatus) {
            Write-Host "✅ PASS: $Name" -ForegroundColor Green
            $TESTS_PASSED++
        } else {
            Write-Host "❌ FAIL: $Name (Expected $ExpectedStatus, got $($response.StatusCode))" -ForegroundColor Red
            $TESTS_FAILED++
        }
    } catch {
        Write-Host "❌ FAIL: $Name - Error: $($_.Exception.Message)" -ForegroundColor Red
        $TESTS_FAILED++
    }
}

# Ejecutar tests
Write-Host "`n🧪 Testing Counter API...`n" -ForegroundColor Cyan

Test-Endpoint -Name "GET /counter" -Method Get -Endpoint "/counter"
Test-Endpoint -Name "POST /counter/update" -Method Post -Endpoint "/counter/update" -Body '{"count": 42}'
Test-Endpoint -Name "POST /counter/increment" -Method Post -Endpoint "/counter/increment" -Body ""
Test-Endpoint -Name "POST /counter/reset" -Method Post -Endpoint "/counter/reset" -Body ""

# Resumen
Write-Host "`n" -ForegroundColor Cyan
Write-Host "Tests Passed: $TESTS_PASSED" -ForegroundColor Green
Write-Host "Tests Failed: $TESTS_FAILED" -ForegroundColor Red
Write-Host ""
```

**Ejecutar:**
```bash
.\test-api.ps1
```

---

## 8️⃣ Checklist de Validación

- [ ] Servidor está ejecutando en http://localhost:3000
- [ ] GET /counter retorna objeto con id y count
- [ ] POST /counter/update acepta número en body
- [ ] POST /counter/increment suma 1
- [ ] POST /counter/reset vuelve a 0
- [ ] Todos los endpoints retornan HTTP 200
- [ ] CORS está habilitado (sin errores)
- [ ] Datos se guardan en base de datos
- [ ] Puedo conectar desde React en puerto 5173

---

## 9️⃣ Troubleshooting

| Error | Causa | Solución |
|-------|-------|----------|
| Connection refused | Servidor no corre | Ejecuta `npm run start:dev` |
| CORS error | Origen no permitido | Agrega en src/main.ts |
| 400 Bad Request | JSON inválido | Verifica formato del body |
| 500 Server Error | Error en BD | Verifica conexión y logs |
| Port 3000 in use | Otro proceso | Cambia PORT en .env |

---

## 🔟 Logs y Debug

### Ver logs del servidor
```bash
npm run start:dev
```

Deberías ver:
```
✓ Application is running on: http://localhost:3000
✓ CORS enabled for: http://localhost:5173
```

### Ver queries SQL
En `.env`, cambia:
```env
DB_LOGGING=true
```

---

**¡Todo listo para testear tu API! 🚀**
