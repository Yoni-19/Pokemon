/**
 * Ejemplo de integración con Frontend React/Vite
 * 
 * Este archivo muestra cómo conectar tu aplicación React
 * con el backend NestJS en el puerto 3000
 * 
 * NOTA: Este es un archivo de ejemplo. Copia el contenido que necesites
 * a tu proyecto React en src/services/ o src/hooks/
 */

// ============================================================
// 1. Configuración de axios (recomendado)
// ============================================================

// npm install axios
// import axios from 'axios';

const API_CLIENT = 'http://localhost:3000'; // axios.create({...})

// Si usas axios:
// const API_CLIENT = axios.create({
//   baseURL: 'http://localhost:3000',
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// ============================================================
// 2. Servicio de Counter
// ============================================================

// ============================================================
// 2. Servicio de Counter
// ============================================================

export const counterService = {
  /**
   * Obtiene el valor actual del contador
   */
  getCounter: async () => {
    // Si usas axios:
    // const response = await API_CLIENT.get('/counter');
    // return response.data;
    
    const response = await fetch('http://localhost:3000/counter');
    return response.json();
  },

  /**
   * Actualiza el contador con un nuevo valor
   * @param count - Nuevo valor del contador
   */
  updateCounter: async (count: number) => {
    // Si usas axios:
    // const response = await API_CLIENT.post('/counter/update', { count });
    // return response.data;
    
    const response = await fetch('http://localhost:3000/counter/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ count })
    });
    return response.json();
  },

  /**
   * Incrementa el contador en 1
   */
  increment: async () => {
    // Si usas axios:
    // const response = await API_CLIENT.post('/counter/increment');
    // return response.data;
    
    const response = await fetch('http://localhost:3000/counter/increment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    return response.json();
  },

  /**
   * Reinicia el contador a 0
   */
  reset: async () => {
    // Si usas axios:
    // const response = await API_CLIENT.post('/counter/reset');
    // return response.data;
    
    const response = await fetch('http://localhost:3000/counter/reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    return response.json();
  },
};

// ============================================================
// 3. Ejemplo: Hook React (usando useState y useEffect)
// ============================================================

// npm install react

// import { useState, useEffect } from 'react';

export function useCounter() {
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Obtener valor inicial
  useEffect(() => {
    fetchCounter();
  }, []);

  const fetchCounter = async () => {
    try {
      setLoading(true);
      const data = await counterService.getCounter();
      setCount(data.count);
      setError(null);
    } catch (err) {
      setError('Error al obtener el contador');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleIncrement = async () => {
    try {
      setLoading(true);
      const data = await counterService.increment();
      setCount(data.count);
      setError(null);
    } catch (err) {
      setError('Error al incrementar');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (newCount: number) => {
    try {
      setLoading(true);
      const data = await counterService.updateCounter(newCount);
      setCount(data.count);
      setError(null);
    } catch (err) {
      setError('Error al actualizar');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    try {
      setLoading(true);
      const data = await counterService.reset();
      setCount(data.count);
      setError(null);
    } catch (err) {
      setError('Error al resetear');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    count,
    loading,
    error,
    increment: handleIncrement,
    update: handleUpdate,
    reset: handleReset,
    refetch: fetchCounter,
  };
}

// ============================================================
// 4. Ejemplo: Componente React
// ============================================================

// import React from 'react';

/*
export function CounterComponent() {
  const { count, loading, error, increment, reset } = useCounter();

  if (error) {
    return <div style={{ color: 'red' }}>Error: {error}</div>;
  }

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>Contador</h1>
      <div style={{ fontSize: '48px', margin: '20px 0' }}>
        {loading ? 'Cargando...' : count}
      </div>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={increment} disabled={loading}>
          Incrementar
        </button>
        <button onClick={reset} disabled={loading}>
          Resetear
        </button>
      </div>
    </div>
  );
}
*/

// ============================================================
// 5. Uso en tu aplicación principal
// ============================================================

/*
import React from 'react';
import { CounterComponent } from './components/CounterComponent';

function App() {
  return (
    <div>
      <h1>Mi Aplicación</h1>
      <CounterComponent />
    </div>
  );
}

export default App;
*/

// ============================================================
// 6. Alternativa: Usar Fetch API (sin axios)
// ============================================================

export const counterServiceFetch = {
  getCounter: async () => {
    const response = await fetch('http://localhost:3000/counter');
    return response.json();
  },

  updateCounter: async (count: number) => {
    const response = await fetch('http://localhost:3000/counter/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ count }),
    });
    return response.json();
  },

  increment: async () => {
    const response = await fetch('http://localhost:3000/counter/increment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    return response.json();
  },

  reset: async () => {
    const response = await fetch('http://localhost:3000/counter/reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    return response.json();
  },
};

// ============================================================
// 7. Tipos TypeScript (opcional pero recomendado)
// ============================================================

export interface Counter {
  id: string;
  count: number;
}

export interface UpdateCounterRequest {
  count: number;
}
